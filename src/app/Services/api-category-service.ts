import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../components/category/category';
import { ICategory } from '../Models/icategory';
import { Environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiCategoryService {
  
  constructor(private http: HttpClient)
  {

  }
  GetAllCategories():Observable<ICategory[]>{
    return this.http.get<ICategory[]>(`${Environment.baseURL}/Categories`);
  }
}
