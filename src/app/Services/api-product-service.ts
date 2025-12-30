import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../Models/product';
import { Observable } from 'rxjs';
import { Environment } from '../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class ApiProductService {
  constructor(private http: HttpClient) {}
  GetAllProducts():Observable<Product[]> {
    return this.http.get<Product[]>(`${Environment.baseURL}/Products`);
  }
  GetProductById(id:number):Observable<Product[]>{
    return this.http.get<Product[]>(`${Environment.baseURL}/Products?Id=${id}`) ;
  }
  SaveProduct(newProduct:Product):Observable<Product>{
    newProduct.Id=0;
    newProduct.Quantitity=1;
    return this.http.post<Product>(`${Environment.baseURL}/Products`,newProduct);
  }
  UpdateProduct(updatedProduct:Product):Observable<Product>{
    return this.http.put<Product>(`${Environment.baseURL}/Products?Id=${updatedProduct.Id}`,updatedProduct);
  }

}
