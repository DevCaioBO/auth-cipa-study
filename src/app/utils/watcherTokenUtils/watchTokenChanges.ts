import { Router } from "@angular/router";
import { BehaviorSubject } from "rxjs";
import { TokenBody } from "../../models/token-body";
import {jwtDecode} from "jwt-decode";

export function watchTokenChanges(
    tokenSubject: BehaviorSubject<string | null>,
    router: Router,
    logoutTimeOut:any,
    logout: () => void) {
    clearTimeout(logoutTimeOut)
    const token = tokenSubject.value
    if(!token){
        logout()
    }
    let expiresIn:number=0;
    try{
        const decoded = jwtDecode<TokenBody>(token!)
        expiresIn = (decoded.exp - Math.floor(Date.now() / 1000)) * 1000;
    }catch{
        return logout()
    }
    if(expiresIn >0){
        logoutTimeOut = setTimeout(() => logout(), expiresIn)}
    else{
        logout()
    }

}