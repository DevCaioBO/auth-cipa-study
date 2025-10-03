import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CardModule } from 'primeng/card'
import { ButtonModule } from 'primeng/button'
import { InputTextModule } from 'primeng/inputtext'
import { FloatLabelModule } from 'primeng/floatlabel';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { getPasswordError } from '../../utils/passwordMessages';
import { CipaAuthService } from '../../services/cipa-auth/cipa-auth.service';
import { CipaTokenService } from '../../services/cipa-token/cipa-token.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cipa-form',
  imports: [
    CardModule,
    ReactiveFormsModule,
    InputTextModule,
    FloatLabelModule,
    CommonModule,
    ButtonModule,
    RouterLink
  ],
  templateUrl: './cipa-form.component.html',
  styleUrl: './cipa-form.component.scss'
})
export class CipaFormComponent {
  @Input() authGroup?: FormGroup;
  @Input() action: string = '';
  hollowImage: string = 'assets/img/tivit-logo.svg';

  private electionService = inject(CipaAuthService);
  private tokenService = inject(CipaTokenService);
  private router = inject(Router)
  message: string = '';


  onSubmit(): void {
    if (this.authGroup?.invalid) {
      this.authGroup.markAllAsTouched()
    } else {
      const formValue = this.authGroup?.value;
      this.action === 'login' ?
        this.electionService.loginUser(formValue).subscribe({
          next: (response) => {
            this.message = "Usuário Logado com sucesso!";
            this.tokenService.setToken(response.token);
           
            this.authGroup?.reset();
            this.router.navigate(['/home'])
          },
          error: (error) => {
            this.message = "Erro ao Logar o usuário. Tente novamente.";
            console.error('Erro ao Logar o usuário:', error);
            console.log(this.authGroup?.value);
          }
        }) :
        this.electionService.registerUser(formValue).subscribe({
          next: (response) => {
            this.message = "Usuário registrado com sucesso!";
            this.authGroup?.reset();
            this.router.navigate(['/login'])
          },
          error: (error) => {
            this.message = "Erro ao registrar o usuário. Tente novamente.";
            console.error('Erro ao registrar o usuário:', error);
            console.log(this.authGroup?.value);
          }
        })
    }
  }

  getPasswordError(): string | null {
    const control = this.authGroup?.get('userPassword');
    if (control && control.errors && (control.touched || control.dirty)) {
      return getPasswordError(control);
    }
    return null;
  }

  showError(controlName: string, errorCode: string): boolean {
    const control = this.authGroup?.get(controlName);
    return !!(
      control &&
      control.hasError(errorCode) &&
      (control.touched || control.dirty)
    );
  }



}