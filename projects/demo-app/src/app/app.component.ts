import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

// IMPORT YOUR LIBRARY HERE
import { NgxFocusCarouselComponent } from '../../../ngx-focus-carousel/src/public-api';
import { CarouselItem } from '../../../ngx-focus-carousel/src/lib/carousel.model';

@Component({
  selector: 'app-root',
  standalone: true,
  // Import the library component
  imports: [CommonModule, RouterOutlet, NgxFocusCarouselComponent], 
  template: `
    <div style="padding: 20px; font-family: sans-serif;">
      <h1>My Library Test</h1>

      <!-- 1. Default Mode -->
      <h3>1. Default Mode</h3>
      <ngx-focus-carousel [items]="basicData"></ngx-focus-carousel>

      <hr style="margin: 40px 0;">

      <!-- 2. Custom Template Mode -->
      <h3>2. Custom Template Mode (User Profiles)</h3>
      <ngx-focus-carousel [items]="profileData">
        
        <!-- TEMPLATE -->
        <ng-template #itemTemplate let-item>
          <div style="height: 100%; background: #f5f5f5; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 10px;">
            <img [src]="item.avatar" style="width: 80px; height: 80px; border-radius: 50%; margin-bottom: 10px;">
            <h2 style="margin: 0; color: #333; font-size: 18px;">{{ item.name }}</h2>
            <p style="margin: 5px 0; color: gray;">{{ item.role }}</p>
          </div>
        </ng-template>

      </ngx-focus-carousel>

    </div>
  `,
  styles: [`
  /* 1. The White Card Container */
  .profile-card {
    height: 100%;
    width: 100%; /* Force it to fill the animated box */
    background: white; /* Make background White so we can see it! */
    display: flex; 
    flex-direction: column; 
    align-items: center; 
    justify-content: center;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 4px;
    overflow: hidden; /* Hide content when card is skinny */
  }

  /* 2. The Avatar Image */
  .avatar-wrapper {
    width: 80px; 
    height: 80px; 
    border-radius: 50%; 
    overflow: hidden; 
    margin-bottom: 15px;
    border: 3px solid #673ab7; /* Purple border */
    flex-shrink: 0; /* Prevent squashing */
  }

  .avatar-wrapper img { 
    width: 100%; 
    height: 100%; 
    object-fit: cover; 
  }

  /* 3. The Text */
  h2 { margin: 0; font-size: 20px; color: #333; white-space: nowrap; }
  p { margin: 5px 0 15px 0; color: #666; font-size: 14px; white-space: nowrap; }

  /* 4. The Button */
  button {
    background: #673ab7; 
    color: white; 
    border: none; 
    padding: 8px 20px;
    border-radius: 20px; 
    cursor: pointer; 
    font-weight: bold;
    white-space: nowrap;
  }
`]

})
export class AppComponent {
  title = 'demo-app';

  // Test Data 1
  basicData: CarouselItem[] = [
    { title: 'Mountain', img: 'https://picsum.photos/id/1015/600/400' },
    { title: 'River', img: 'https://picsum.photos/id/1016/600/400' },
    { title: 'Forest', img: 'https://picsum.photos/id/1019/600/400' },
    { title: 'Ocean', img: 'https://picsum.photos/id/1018/600/400' },
  ];

  // Test Data 2
  profileData: CarouselItem[] = [
    { name: 'Alice', role: 'Manager', avatar: 'https://i.pravatar.cc/150?img=1' },
    { name: 'Bob', role: 'Developer', avatar: 'https://i.pravatar.cc/150?img=3' },
    { name: 'Charlie', role: 'Designer', avatar: 'https://i.pravatar.cc/150?img=5' },
    { name: 'Diana', role: 'Admin', avatar: 'https://i.pravatar.cc/150?img=9' },
  ];
}
