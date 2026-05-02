import { Component, ElementRef, ViewChildren, QueryList, AfterViewInit, OnDestroy, NgZone, TemplateRef, ViewChild, Input, Output, EventEmitter, ContentChild, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { CarouselItem } from './carousel.model';

@Component({
  selector: 'ngx-focus-carousel',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, MatDialogModule, MatIconModule],
  template: `
    <div class="carousel-main-wrapper">
      
      <!-- HEADER -->
      <div class="header">
        <h2>Featured Content</h2>
        <button mat-stroked-button color="primary" (click)="openShowAll()">Show All</button>
      </div>

      <!-- SCROLL AREA (Scoped with #scrollContainer) -->
      <div class="carousel-scroll-area" #scrollContainer>
        <div class="spacer"></div>

        <!-- CARD LOOP -->
        <div class="card-wrapper" 
             *ngFor="let item of displayItems" 
             #cardItem 
             (click)="handleCardClick(item)">
            
            <mat-card class="inner-material-card">
                
                <!-- CUSTOM TEMPLATE INJECTION -->
                <ng-container *ngIf="itemTemplateRef; else defaultImage">
                    <ng-container *ngTemplateOutlet="itemTemplateRef; context: { $implicit: item }">
                    </ng-container>
                </ng-container>

                <!-- DEFAULT IMAGE FALLBACK -->
                <ng-template #defaultImage>
                    <img [src]="item.img" [alt]="item.title || 'Image'">
                    <div class="card-overlay" *ngIf="item.title">
                      <h3>{{ item.title }}</h3>
                    </div>
                </ng-template>

            </mat-card>
        </div>

        <div class="spacer"></div>
      </div>

    </div>

    <!-- POPUP DIALOG (Fixed to use Custom Templates) -->
    <ng-template #gridDialog>
      <div class="dialog-content">
        <div class="dialog-header">
          <h2 mat-dialog-title>All Content</h2>
          <button mat-icon-button mat-dialog-close><mat-icon>close</mat-icon></button>
        </div>
        
        <div mat-dialog-content class="grid-container">
          <div class="grid-item" *ngFor="let item of items" (click)="handleCardClick(item)">
            
            <!-- 1. REUSE CUSTOM TEMPLATE IN POPUP -->
            <ng-container *ngIf="itemTemplateRef; else defaultGridItem">
                 <ng-container *ngTemplateOutlet="itemTemplateRef; context: { $implicit: item }">
                 </ng-container>
            </ng-container>

            <!-- 2. FALLBACK DEFAULT GRID ITEM -->
            <ng-template #defaultGridItem>
                <img [src]="item.img" *ngIf="item.img">
                <p>{{ item.title }}</p>
            </ng-template>

          </div>
        </div>
      </div>
    </ng-template>
  `,
  styles: [`
    .carousel-main-wrapper {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      display: block;
    }

    .header {
      display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;
    }
    
    .header h2 { margin: 0; font-size: 24px; font-weight: 500; }

    .carousel-scroll-area {
      display: flex; align-items: center;
      height: 400px; 
      overflow-x: auto;
      scroll-behavior: smooth;
      padding-bottom: 10px;
    }
    
    .carousel-scroll-area::-webkit-scrollbar { display: none; }
    .carousel-scroll-area { scrollbar-width: none; }

    .spacer { min-width: 40%; }

    .card-wrapper {
      flex: 0 0 200px; 
      height: 350px; 
      margin: 0 10px;
      transition: flex-basis 0.1s linear, min-width 0.1s linear;
      will-change: flex-basis, min-width;
      cursor: pointer;
    }

    .inner-material-card {
      width: 100%; height: 100%;
      padding: 0 !important;
      overflow: hidden; position: relative; background: #000;
      border-radius: var(--ngx-card-radius, 0px);
    }

    .inner-material-card img { 
      width: 100%; height: 100%; object-fit: cover; display: block; 
    }

    .card-overlay {
      position: absolute; bottom: 0; left: 0; width: 100%;
      padding: 16px; background: linear-gradient(transparent, rgba(0,0,0,0.9));
      color: white;
    }
    
    .card-overlay h3 { margin: 0; font-size: 18px; }

    ::ng-deep .custom-carousel-dialog {
      width: 800px !important; height: 600px !important;
      max-width: 95vw !important; max-height: 90vh !important;
    }

    .dialog-header {
      display: flex; justify-content: space-between; align-items: center;
    }

    .grid-container {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; padding-bottom: 20px;
    }
    
    /* UPDATED GRID ITEM STYLES */
    .grid-item {
      cursor: pointer;
      height: 250px; /* Fixed height for consistent grid */
      overflow: hidden;
      border: 1px solid #eee;
      border-radius: 8px;
      background: #f9f9f9;
    }
    
    .grid-item img { width: 100%; height: 150px; object-fit: cover; }
    .grid-item p { font-weight: 500; margin-top: 8px; text-align: center;}
  `]
})
export class NgxFocusCarouselComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('cardItem') cardItems!: QueryList<ElementRef>;
  @ViewChild('scrollContainer') scrollContainer!: ElementRef; 
  @ViewChild('gridDialog') gridDialogTemplate!: TemplateRef<any>;
  
  @Input() items: CarouselItem[] = []; 
  @Output() itemClick = new EventEmitter<CarouselItem>();
  @ContentChild('itemTemplate') itemTemplateRef!: TemplateRef<any>;

  constructor(
    private ngZone: NgZone, 
    private dialog: MatDialog,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  get displayItems(): CarouselItem[] {
    if (!this.items || this.items.length === 0) return [];
    return [...this.items, ...this.items, ...this.items];
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        const container = this.scrollContainer.nativeElement;
        if (container) {
          container.addEventListener('scroll', this.onScroll.bind(this));
          this.onScroll({ target: container } as any);
          setTimeout(() => container.scrollLeft = 600, 50);
        }
      });
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId) && this.scrollContainer) {
      const container = this.scrollContainer.nativeElement;
      if (container) {
        container.removeEventListener('scroll', this.onScroll.bind(this));
      }
    }
  }

  onScroll(event: Event) {
    const container = event.target as HTMLElement;
    if (!container) return;

    requestAnimationFrame(() => {
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.width / 2;

      this.cardItems.forEach((item) => {
        const el = item.nativeElement;
        const rect = el.getBoundingClientRect();
        
        const cardCenter = (rect.left - containerRect.left) + (rect.width / 2);
        const distance = Math.abs(containerCenter - cardCenter);
        
        const activeZone = 400; 
        const minWidth = 200; 
        const maxWidth = 500; 
        
        let currentWidth = minWidth;
        let opacity = 0.7; 

        if (distance < activeZone) {
          const factor = 1 - (distance / activeZone);
          currentWidth = minWidth + ((maxWidth - minWidth) * factor);
          opacity = 0.7 + (0.3 * factor);
        }

        el.style.flexBasis = `${currentWidth}px`;
        el.style.minWidth = `${currentWidth}px`; 
        el.style.opacity = `${opacity}`;
      });
    });
  }

  openShowAll() {
    this.dialog.open(this.gridDialogTemplate, {
      panelClass: 'custom-carousel-dialog'
    });
  }

  handleCardClick(item: CarouselItem) {
    this.itemClick.emit(item);
  }
}
