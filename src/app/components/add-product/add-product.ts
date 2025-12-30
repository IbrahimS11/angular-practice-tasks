import { Component, OnInit } from '@angular/core';
import { Product } from '../../Models/product';
import { FormsModule } from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';
import { ApiCategoryService } from '../../Services/api-category-service';
import { Category } from '../category/category';
import { Border } from "../../directives/border";
import { ICategory } from '../../Models/icategory';
import { ApiProductService } from '../../Services/api-product-service';
import { Router } from '@angular/router';
import { AboutUs } from "../about-us/about-us";

@Component({
  selector: 'app-add-product',
  imports: [FormsModule, CommonModule, JsonPipe, Border, AboutUs],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct implements OnInit {
   constructor(private ApiCategoryService:ApiCategoryService,
     private ApiProductService:ApiProductService,
    private router:Router){ {
      if(this.router.url.includes('updateProduct')){
        this.AddOrUpdate=false;
        const idString=this.router.url.split('/')[2];
        const idNumber=Number(idString);
        this.ApiProductService.GetProductById(idNumber).subscribe({
          next:(prod)=>{
            this.newProduct=prod[0];
            console.log(this.newProduct);
          }
        });
      }

   }
   
   
}  
Categories:ICategory[]=[];
newProduct:Product={} as Product;
AddOrUpdate:boolean=true; // true for Add , false for Update
ngOnInit(): void {
    this.ApiCategoryService.GetAllCategories().subscribe({
      next: (data) => {
        console.log(data);
        this.Categories = data;
      }
      
    });
    
  }
  SaveProduct(){
    if(this.AddOrUpdate){
    this.ApiProductService.SaveProduct(this.newProduct).subscribe({
      next: (data) => {
              alert("Product Saved Successfully!");
              this.router.navigate(['/products']);
            },
      error: (err) => {
        console.error("Error saving product:", err);
      }
      });
    }
      else{
      this.ApiProductService.UpdateProduct(this.newProduct).subscribe({
      next:(data)=>{
        alert("Product Updated Successfully!");
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error("Error saving product:", err);
      }
    });
    }
  }
}

