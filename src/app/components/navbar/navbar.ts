import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { UserAuthService } from '../../Services/user-auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  IsLogin:boolean;
  constructor(private userAuthService:UserAuthService){
    this.IsLogin=userAuthService.IsLogin();
  }
  ngOnInit(): void {
    this.userAuthService.ObservableToSendLoginState.subscribe({
      next:(LOginState)=>{this.IsLogin=LOginState;
        console.log(LOginState);
      }
    });
   }
  Login(){
     this.userAuthService.Login();
  }
  Logout(){
    this.userAuthService.Logout();
  }
    

}
