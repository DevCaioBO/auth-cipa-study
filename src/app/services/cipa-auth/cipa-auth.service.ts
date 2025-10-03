import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserElection } from '../../models/user-election';
import { CipaLoginResponse } from '../../models/cipa-login-response';
import {RamdomUser} from '../../models/ramdom-user'
@Injectable({
  providedIn: 'root'
})
export class CipaAuthService {
  private http = inject(HttpClient);

  registerUser(electionData: Omit<UserElection, 'userId'>) {
    return this.http.post('http://localhost:8080/routine/register', electionData);
  }
  loginUser(electionData: Omit<UserElection, 'userId' | 'userName'>) {
    return this.http.post<CipaLoginResponse>('http://localhost:8080/routine/login', electionData);
  }

  getRandomUsers(){
    return this.http.get<RamdomUser>('https://randomuser.me/api/?results=5')
  }
}
