import { Component, inject} from '@angular/core';
import { CipaTokenService } from '../../services/cipa-token/cipa-token.service';
import { CipaMenuComponent } from '../../components/cipa-menu/cipa-menu.component';
import { DisplayCandidatesComponent } from '../../components/home-components/display-candidates/display-candidates.component';

@Component({
  selector: 'app-home-page',
  imports: [CipaMenuComponent,DisplayCandidatesComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  private tokenService = inject(CipaTokenService);
   showCandidates:boolean=false
}
