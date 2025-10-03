import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CandidateCardComponent } from '../candidate-components/candidate-card/candidate-card.component';
import { FragUser } from '../../../models/frag-user';
import { CipaAuthService } from '../../../services/cipa-auth/cipa-auth.service';
import { jwtDecode } from 'jwt-decode';
import { formatterOfTime } from '../../../utils/formatOfTime';



@Component({
  selector: 'app-display-candidates',
  imports: [CandidateCardComponent],
  templateUrl: './display-candidates.component.html',
  styleUrl: './display-candidates.component.scss'
})
export class DisplayCandidatesComponent {
    users: FragUser[] = [];

  visible:boolean=false

  constructor(private cipaAuthService: CipaAuthService) {
     this.initToken()
  }
candidate:string=""
  ngOnInit() {
    this.cipaAuthService.getRandomUsers().subscribe(res => {
      this.users = res.results;
      console.log(this.users);
    });
  }

    token: string | null = null;
expiresIn: number = 0;

formatterOfTime = formatterOfTime;


initToken() {
  this.token = localStorage.getItem('token');

  if (!this.token) {
    this.expiresIn = 0;
    return;
  }

  try {
    const { exp } = jwtDecode<{ exp?: number }>(this.token);
    this.expiresIn = exp ? (exp * 1000 - Date.now()) : 0;
  } catch {
    this.expiresIn = 0;
  }
}


 

}
