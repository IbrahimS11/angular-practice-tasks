import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserAuthService } from '../Services/user-auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  let _userAuthService= inject(UserAuthService);
  let _router=inject(Router);
  if(_userAuthService.IsLogin()){
    return true;
  }
  //_router.navigateByUrl('/Login');
  else{
    //we can make here alert message or toast notification
    _router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }
  
};
