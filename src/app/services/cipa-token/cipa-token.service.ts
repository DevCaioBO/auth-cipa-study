import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { syncWithStorage } from '../../utils/watcherTokenUtils/syncWithStorage';
import { watchTokenChanges } from '../../utils/watcherTokenUtils/watchTokenChanges';

@Injectable({
  providedIn: 'root'
})
export class CipaTokenService {
  private tokenSubject = new BehaviorSubject<string | null>(null);
  token$ = this.tokenSubject.asObservable();

  private router = inject(Router)
  private logoutTimeOut: any;
  constructor() {
  const token = localStorage.getItem('token');
  this.tokenSubject.next(token);     
  watchTokenChanges(this.tokenSubject, this.router, this.logoutTimeOut, this.logout.bind(this));
    window.addEventListener('storage', (event) => {
      if (event.key === 'token' && !event.newValue) {
        this.logout();
      }
    });
}

 
  setToken(token: string | null) {
    if(token){
      localStorage.setItem('token', token);
    }else{
         localStorage.removeItem('token')
    }
    this.tokenSubject.next(token);
    watchTokenChanges(this.tokenSubject, this.router, this.logoutTimeOut, () => this.logout());
  }
 logout() {
  localStorage.removeItem('token');
  this.tokenSubject.next(null);
  clearTimeout(this.logoutTimeOut);
  this.router.navigate(['/login']);
}


}
