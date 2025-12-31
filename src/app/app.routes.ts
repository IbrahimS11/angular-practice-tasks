import { Routes } from '@angular/router';
import { Products } from './components/products/products';
import { Category } from './components/category/category';
import { Order } from './components/order/order';
import { Details } from './components/details/details';
import { LoginComponent } from './components/Login/login-component/login-component';
import { authGuard } from './guards/auth-guard';
import { AddProduct } from './components/add-product/add-product';
export const routes: Routes = [
    { path: '', redirectTo: '/products', pathMatch: 'full' },
    { path: 'products', component: Products, canActivate:[authGuard] },
    { path: 'products/:id', component: Details },
    { path: 'categories', component: Category },
    { path: 'order', component: Order ,canActivate:[authGuard]},
    { path: 'login',component: LoginComponent},
    { path: 'addProduct',component:AddProduct},
    { path: 'updateProduct/:id',component:AddProduct},
    { path: '**', redirectTo: '/products' } 
    
];
