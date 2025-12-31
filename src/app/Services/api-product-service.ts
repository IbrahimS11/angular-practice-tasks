import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../Models/product';
import { Observable } from 'rxjs';
import { Environment } from '../environments/environment';
import { UserAuthService } from './user-auth-service';


@Injectable({
  providedIn: 'root',
})
export class ApiProductService {
  constructor(private http: HttpClient, private _UserAuthService: UserAuthService) { }
  GetAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${Environment.baseURL}/Products`);
  }
  GetAllFromBackEndNet(): Observable<any> {
    return this.http.get<any>(`http://localhost:5140/api/Product`
    );
  }

  GetProductById(id: number): Observable<Product[]> {
    let httpParams = new HttpParams();
    httpParams = httpParams.append('Id', id.toString());

    return this.http.get<Product[]>(`${Environment.baseURL}/Products`, {
      params: httpParams
    });
  }
  SaveProduct(newProduct: Product): Observable<Product> {
    newProduct.Id = 0;
    newProduct.Quantitity = 1;
    return this.http.post<Product>(`${Environment.baseURL}/Products`, newProduct
    );
  }
  UpdateProduct(updatedProduct: Product): Observable<Product> {
    return this.http.put<Product>(`${Environment.baseURL}/Products/${updatedProduct.Id}`, updatedProduct);
  }

}
