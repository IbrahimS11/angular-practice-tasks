import { Injectable } from '@angular/core';
import { Product } from '../Models/product';
@Injectable({
  providedIn: 'root',
})
export class ProductsStatic {
    Products: Product[] = [
     // IPhone (categoryId = 1)
     { Id: 1, Name: 'iPhone 13', Price: 28000, Quantitity: 10, categoryId: 1 },
     { Id: 2, Name: 'iPhone 14', Price: 34000, Quantitity: 8, categoryId: 1 },
     { Id: 3, Name: 'iPhone 15 Pro', Price: 52000, Quantitity: 5, categoryId: 1 },
     { Id: 4, Name: 'iPhone SE', Price: 18000, Quantitity: 12, categoryId: 1 },
   
     // Android (categoryId = 2)
     { Id: 5, Name: 'Samsung Galaxy S23', Price: 30000, Quantitity: 9, categoryId: 2 },
     { Id: 6, Name: 'Samsung Galaxy A54', Price: 16000, Quantitity: 15, categoryId: 2 },
     { Id: 7, Name: 'Xiaomi Redmi Note 12', Price: 12000, Quantitity: 20, categoryId: 2 },
     { Id: 8, Name: 'Oppo Reno 10', Price: 14000, Quantitity: 14, categoryId: 2 },
   
     // Tablet (categoryId = 3)
     { Id: 9, Name: 'Samsung Galaxy Tab S9', Price: 26000, Quantitity: 6, categoryId: 3 },
     { Id: 10, Name: 'Huawei MatePad 11', Price: 19000, Quantitity: 7, categoryId: 3 },
     { Id: 11, Name: 'Lenovo Tab P11', Price: 15000, Quantitity: 10, categoryId: 3 },
     { Id: 12, Name: 'Xiaomi Pad 6', Price: 18000, Quantitity: 9, categoryId: 3 },
   
     // iPad (categoryId = 4)
     { Id: 13, Name: 'iPad 10th Gen', Price: 24000, Quantitity: 8, categoryId: 4 },
     { Id: 14, Name: 'iPad Air M1', Price: 32000, Quantitity: 6, categoryId: 4 },
     { Id: 15, Name: 'iPad Pro 11"', Price: 45000, Quantitity: 4, categoryId: 4 },
     { Id: 16, Name: 'iPad Mini', Price: 22000, Quantitity: 7, categoryId: 4 },
   
     // Laptop (categoryId = 5)
     { Id: 17, Name: 'Dell XPS 13', Price: 48000, Quantitity: 5, categoryId: 5 },
     { Id: 18, Name: 'HP Pavilion 15', Price: 30000, Quantitity: 10, categoryId: 5 },
     { Id: 19, Name: 'Lenovo ThinkPad E14', Price: 35000, Quantitity: 7, categoryId: 5 },
     { Id: 20, Name: 'MacBook Air M1', Price: 42000, Quantitity: 6, categoryId: 5 }
   ];
   GetAllProducts():Product[]{
     return this.Products;
   }
   GetByCategoryId(categoryId:number):Product[]{
     return this.Products.filter(p=>p.categoryId==categoryId);
   }
   GetProductById(productId:number):Product | undefined{
     return this.Products.find(p=>p.Id==productId);
   }
   ListOfProductsIds():number[]{
    return this.Products.map(p=>p.Id);
   }
  
}
