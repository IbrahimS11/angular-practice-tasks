import { Component, OnInit } from '@angular/core';
import { ProductsStatic } from '../../Services/products-static';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../Models/product';
import { Location } from '@angular/common';
import { NotificationService } from '../../Services/notification-service';
@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  constructor(
    private ActivatedRoute:ActivatedRoute ,
    private productsServices:ProductsStatic,
    private _location:Location,
    private _Router:Router,
    private _notificationServices:NotificationService
  )  {
    this.listOfProductIds=this.productsServices.ListOfProductsIds();
    
  }
  product?:Product;
  ngOnInit() {
        this.product=this.productsServices.GetProductById(this.ActivatedRoute.snapshot.params['id']);
        this._notificationServices.SendNotification().subscribe
        (
          {
            next:(notification)=>{console.log(notification)},
            error:(err)=>{console.log(err)},
            complete:()=>{console.log("Send All Notification Completed successfully")}
          }

        )
  }
  
  listOfProductIds:number[]=[];
  currentIndex:number=0;
  GoBack()
  {
    return this._location.back();
  }

  NextProduct()
  {
    this.currentIndex=this.listOfProductIds.indexOf(this.product!.Id);
    this._Router.navigateByUrl('/products/'+this.listOfProductIds[this.currentIndex+1]);
  }

  PreviousProduct(){
    this.currentIndex=this.listOfProductIds.indexOf(this.product!.Id);
    this._Router.navigateByUrl('/products/'+this.listOfProductIds[this.currentIndex-1]);
  }
}
