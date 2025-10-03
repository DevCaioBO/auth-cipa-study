import { HttpInterceptorFn } from "@angular/common/http";

export const cipaInterceptor: HttpInterceptorFn = (req, next)=> {
    const token = localStorage.getItem('token')
    const skipCipaIntercept = ['/routine/login', '/routine/register']
    const isInterceptSkipped = skipCipaIntercept.some(url => req.url.includes(url))

    if(token && !isInterceptSkipped){
        req = req.clone({
            setHeaders:{
                Authorization: `Bearer ${token}`
            }
        })
    }

    return next(req)
}