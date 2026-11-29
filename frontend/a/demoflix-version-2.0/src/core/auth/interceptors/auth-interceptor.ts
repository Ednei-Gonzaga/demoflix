import { HttpInterceptorFn } from "@angular/common/http";
import { listRoutersPublic } from "../../../environments/auth-constants";


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
    const isPublicRoute = listRoutersPublic.some(route => {
        req.url.includes(route);
    })

    if(isPublicRoute){
        return next(req);
    }

    const token = localStorage.getItem('token');
    
    if (!token){
        return next(req);
    }


  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  

  return next(authReq);

}