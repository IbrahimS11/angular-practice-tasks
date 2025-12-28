import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Products } from "./components/products/products";
import { Footer } from "./components/footer/footer";
import { Header } from "./components/header/header";
import { Home } from "./components/home/home";
import { Navbar } from "./components/navbar/navbar";
import { ShowStore } from "./components/show-store/show-store";
import { Category } from './components/category/category';
import { FormsModule } from '@angular/forms';
import { Order } from './components/order/order';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Footer, Navbar, Home, Order, FormsModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('FirstProjectangular');
}
