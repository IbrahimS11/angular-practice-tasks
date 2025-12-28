import { Injectable } from '@angular/core';
import { observable, Observable } from 'rxjs';
import { observeNotification } from 'rxjs/internal/Notification';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  
  ListOfNotification:string[]=[
    "you have new massage from Ahmed",
    "The Data Updated From Server",
    "you have new suggestion friend",
    "",
    "The Data Completed Successfully"
  ];
  index:number=0;
  SendNotification():Observable<string>
  {
    return new Observable<string>((observe)=>{
      let Interval=setInterval(
        ()=>{
          if(this.index==this.ListOfNotification.length){
             observe.complete();
          }
          else if(this.ListOfNotification[this.index]==""){
            // observe.error();
          }
          else {
            observe.next(this.ListOfNotification[this.index])
            this.index++;
          }
        }
       ,2000 );
       //return observe.unsubscribe(Interval);
       
      }
    );
    
  }
}
