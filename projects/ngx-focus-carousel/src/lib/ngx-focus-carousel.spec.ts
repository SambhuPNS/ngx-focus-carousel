import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxFocusCarouselComponent } from './ngx-focus-carousel.component';

describe('NgxFocusCarouselComponent', () => {
  let component: NgxFocusCarouselComponent;
  let fixture: ComponentFixture<NgxFocusCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxFocusCarouselComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxFocusCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
