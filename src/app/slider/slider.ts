import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ import CommonModule

@Component({
  selector: 'app-slider',
  standalone: true, // if using standalone
  imports: [CommonModule], // ✅ add here
  templateUrl: './slider.html',
  styleUrls: ['./slider.css'],
})
export class SliderComponent {
  images = ['assets/1.jpg', 'assets/2.jpg', 'assets/3.jpg'];
  currentIndex = 0;

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
