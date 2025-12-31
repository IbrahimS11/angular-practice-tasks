import { HttpHandler, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  let NewRequest =req.clone({
    setHeaders: {
      Authorization: `Bearer ${localStorage.getItem('token')}`}
  });
  console.log('Interceptor is working'+NewRequest);
  return next(NewRequest);
};
// export function AuthInterceptor(req:HttpRequest<any>,next:HttpHandlerFn){
//   return next(req);
// }
