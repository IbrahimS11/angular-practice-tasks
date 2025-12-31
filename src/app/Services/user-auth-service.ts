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
    localStorage.setItem('token','NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJmOTdiZWQ5OS03MmY5LTQ3ZDAtODUwZC1iNDA4MzA0ZTMzYWUiLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6Ijk3ZjU2NDg5LWJiZjItNGM2NC1iOWQ5LWUwNmFmNGUyY2Y0MSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL2VtYWlsYWRkcmVzcyI6InRhaGExOTBAZ21haWwuY29tIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvbmFtZSI6InRhaGExIiwiZXhwIjoxNzY3MjY0NjY0LCJpc3MiOiJodHRwczovL2xvY2FsaG9zdDo0NDM4OS8iLCJhdWQiOiJodHRwOi8vbG9jYWxob3N0OjQyMDAvIn0.z8QXK7FteDbvsS6ANgtULcUOJuVKA1JAMsS0l__Xiuo');
    this.ObservableToSendLoginState.next(true);
  }
  Logout()
  {
    localStorage.removeItem('token');
    this.ObservableToSendLoginState.next(false);
  }
  GetToken():string{
    return localStorage.getItem('token')||'';
  }
  IsLogin():boolean{
   return localStorage.getItem('token')?true:false;
  }
  // sendLoginState():boolean{
  //    return 
  // }
}
