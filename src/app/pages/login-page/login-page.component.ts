import { Component } from '@angular/core';
import { CipaFormComponent } from "../../components/cipa-form/cipa-form.component";
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { passwordValidator } from '../../utils/passordRegex';
@Component({
  selector: 'app-login-page',
  imports: [CipaFormComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  loginForm: FormGroup<{

    userEmail:FormControl<string|null>,
    userPassword:FormControl<string|null>
  }>;
  myEmailRegex :RegExp= /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
   
      userEmail: this.fb.control<string|null>('',[Validators.required,  Validators.pattern(this.myEmailRegex)]),
      userPassword: this.fb.control<string|null>('',[Validators.required, passwordValidator()])
    });
  }
}
