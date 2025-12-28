import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { observeNotification } from 'rxjs/internal/Notification';

@Injectable({
  providedIn: 'root',
})
export class UserAuthService {
  ObservableToSendLoginState:BehaviorSubject<boolean>;
  constructor()
  {
   this.ObservableToSendLoginState=new BehaviorSubject<boolean>(localStorage.getItem('token')?true:false);
  }
  Login()
  {
    localStorage.setItem('token','hemooaoenonaeonfoaer23tsaggsgsg');
    this.ObservableToSendLoginState.next(true);
  }
  Logout()
  {
    localStorage.removeItem('token');
    this.ObservableToSendLoginState.next(false);
  }
  IsLogin():boolean{
   return localStorage.getItem('token')?true:false;
  }
  // sendLoginState():boolean{
  //    return 
  // }
}
