import { Component, Input } from '@angular/core';
import { Products } from '../products/products';
import { Category } from '../category/category';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Border } from '../../directives/border';
import{ ICategory } from '../../Models/icategory';
import { Product } from '../../Models/product';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [Products,FormsModule,Border,CommonModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order {

  CategorySelected:number=0;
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
    OrderItems:Product[]=[];
    ProductToCart(productFromProductsComponent:Product){
      console.log("Product from Products Component to Order Component: "+productFromProductsComponent.Name+" Quantity: "+productFromProductsComponent.Quantitity);
      if(this.OrderItems.find(p=>p.Id==productFromProductsComponent.Id)){
        this.OrderItems.find(p=>p.Id==productFromProductsComponent.Id)!.Quantitity+=productFromProductsComponent.Quantitity;
      }
      else{
        this.OrderItems.push(productFromProductsComponent);
      }
    }
    ProductRempovedFromCart?:Product;
    RemoveProductFromOrder(product:Product){
      this.ProductRempovedFromCart=product;
      this.OrderItems=this.OrderItems.filter(p=>p.Id!=product.Id);
    }

}
