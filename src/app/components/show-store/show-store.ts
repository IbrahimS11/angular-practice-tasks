import { Component } from '@angular/core';
import { Store } from '../../Models/store';
@Component({
  selector: 'app-show-store',
  standalone: true,
  templateUrl: './show-store.html',
  styleUrl: './show-store.css',
})
export class ShowStore {
 St:Store;
  constructor() 
  {
    this.St = new Store();
    this.St.Name = "Amr Market";
    this.St.Branches = ["MitGammr", "MitMohsen", "KomHamada"];
    this.St.Logo = "assets/logo.png";
  }
}
