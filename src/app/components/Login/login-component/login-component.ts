import { Component } from '@angular/core';
import { UserAuthService } from '../../../Services/user-auth-service';

@Component({
  selector: 'app-login-component',
  imports: [],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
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
