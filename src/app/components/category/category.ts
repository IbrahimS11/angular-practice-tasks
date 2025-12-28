import { Component } from '@angular/core';
import { ICategory } from '../../Models/icategory';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  categories: ICategory[];
  constructor() {
    this.categories = [
      { Id: 1, Name: 'IPhone', ImageUrl: 'assets/images/IPhone.jpg' },
      { Id: 2, Name: 'Android', ImageUrl: 'assets/images/Android.jpg' },
      { Id: 3, Name: 'Tablet', ImageUrl: 'assets/images/Tablet.jpg' },
      { Id: 4, Name: 'Ipad', ImageUrl: 'assets/images/Ipad.jpg' },
      { Id: 5, Name: 'Laptop', ImageUrl: 'assets/images/Laptop.jpg' },
    ];
    
  }
}
