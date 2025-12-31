import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Product } from '../../Models/product';
import { CommonModule } from '@angular/common';
import{ ICategory } from '../../Models/icategory';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ɵEmptyOutletComponent } from "@angular/router";
import { HighLight } from '../../directives/high-light';
import { Border } from '../../directives/border';
import { BirthDateFromNIDPipe } from '../../pipes/birth-date-from-nid-pipe';
import { ProductsStatic } from '../../Services/products-static';
import { Details } from '../details/details';
import { ApiProductService } from '../../Services/api-product-service';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule,HighLight,Border,BirthDateFromNIDPipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  
   Products!: Product[] ;
   

    TotalPrice:number=0;
    quantity:number=0;
    NatunalID:string='30309141306377';
   @Input() CategorySelected:number=1;
   addToCart(Id:number,Price:number,Quantity:string)
  {
    this.TotalPrice+=Price*parseInt(Quantity);
    this.Products.find(p=>p.Id==Id)!.Quantitity-=parseInt(Quantity);
    console.log("Total Price: "+this.TotalPrice);
  }
  productOrdered:Product;
  @Output() AddProductToCart:EventEmitter<Product>
  constructor(ProductsServices:ProductsStatic ,private router:Router ,private _ApiProductService:ApiProductService) {
    //this.Products=ProductsServices.GetAllProducts();
    this.productOrdered={
      Id:0,
      Name:'',
      Price:0,
      Quantitity:0,
      categoryId:0
    }
    this.AddProductToCart=new EventEmitter<Product>();
  }
  ngOnInit(){
    this._ApiProductService.GetAllProducts().subscribe({
      next: (data) => {
        //console.log(data);
        this.Products = data;
      }
    });
    this._ApiProductService.GetAllFromBackEndNet().subscribe({
      next: (data) => {
        console.log("Data from .Net Backend:");
        console.log(data);
      },
      error:(err)=>{console.log(err)}
    });
  }
  ProductToCart(event:MouseEvent,productFromView:Product, quantity:number)
  {
    //productFromView.Quantitity=quantity;
    event.stopPropagation();
    this.productOrdered={
      Id:productFromView.Id,
      Name:productFromView.Name,
      Price:productFromView.Price,
      Quantitity:quantity,
      categoryId:productFromView.categoryId
    }
    //this.productOrdered.Quantitity=quantity;
    this.AddProductToCart.emit(this.productOrdered );
  }

  @Input()ProductRempovedFromCart?:Product;
  ngOnChanges(){
    if(this.ProductRempovedFromCart){
      this.Products.find(p=>p.Id==this.ProductRempovedFromCart!.Id)!.Quantitity+=this.ProductRempovedFromCart!.Quantitity;
      this.TotalPrice-=this.ProductRempovedFromCart!.Price*this.ProductRempovedFromCart!.Quantitity;
      this.ProductRempovedFromCart=undefined;
    }
  }

  ProductDetails(Id:number)
  {
    this.router.navigateByUrl('/products/'+Id);
  }
  updateProduct(event:MouseEvent,Id:number){
    event.stopPropagation();
    this.router.navigateByUrl('/updateProduct/'+Id);
  }
  
  
}
