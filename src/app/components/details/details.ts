import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { ProductsStatic } from '../../Services/products-static';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../Models/product';
import { CommonModule, Location } from '@angular/common';
import { NotificationService } from '../../Services/notification-service';
import { ApiProductService } from '../../Services/api-product-service';
import { JsonPipe } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
@Component({
  selector: 'app-details',
  standalone: true,
  imports: [JsonPipe,CommonModule,FormsModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  constructor(
    private ActivatedRoute:ActivatedRoute ,
    private productsServices:ProductsStatic,
    private _location:Location,
    private _Router:Router,
    private _notificationServices:NotificationService,
    private _ApiProductService:ApiProductService,
    private _changeDetectorRef:ChangeDetectorRef
  )  {
    this.listOfProductIds=this.productsServices.ListOfProductsIds();
    this.product={
      Id:0,
      Name:'',
      Price:0,
      Quantitity:0,
      categoryId:0
    };
  }
  product:Product;
  id:number=0;
  ngOnInit() {
       // this.product=this.productsServices.GetProductById(this.ActivatedRoute.snapshot.params['id']);
       this.ActivatedRoute.params.subscribe(params=>{
        this.id=+params['id'];
        this._ApiProductService.GetProductById(this.id).subscribe({
          next:(prod)=>{//this.product=prod
          
            this.product=prod[0];
            console.log(this.product);
            console.log(prod);
            this._changeDetectorRef.detectChanges();
          },
          error:(err)=>{console.log(err)},
        });

        // this._notificationServices.SendNotification().subscribe
        // (
        //   {
        //     next:(notification)=>{console.log(notification)
        //     //  this.product.Name+= ' - '+notification;
        //     },
        //     error:(err)=>{console.log(err)},
        //     complete:()=>{console.log("Send All Notification Completed successfully")}
        //   }

        // )
       });
        
        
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
    if(this.currentIndex!=this.listOfProductIds.length-2)
    this._Router.navigateByUrl('/products/'+this.listOfProductIds[this.currentIndex+1]);
  }

  PreviousProduct(){
    this.currentIndex=this.listOfProductIds.indexOf(this.product!.Id);
    if(this.currentIndex>0)
    this._Router.navigateByUrl('/products/'+this.listOfProductIds[this.currentIndex-1]);
  }
}
