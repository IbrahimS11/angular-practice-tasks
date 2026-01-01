import { HttpHandler, HttpHandlerFn, HttpInterceptorFn, HttpRequest, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  let NewRequest =req.clone({
    setHeaders: {
      Authorization: `Bearer ${localStorage.getItem('token')}`}
  });
  console.log('Interceptor is working'+NewRequest);
  return next(NewRequest).pipe(
    tap(event => {
      if(event instanceof HttpResponse && event.status === 200){
        console.log('Request successful');
      }
    }, error => {
      if (error.status === 401) {
        console.log('Unauthorized access - redirecting to login.');
      } else if (error.status === 403) {
        console.log('Forbidden access - you do not have permission to access this resource.');
      }
    })
  );
};
// export function AuthInterceptor(req:HttpRequest<any>,next:HttpHandlerFn){
//   return next(req);
// }
