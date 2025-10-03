import { Component } from '@angular/core';
import { CipaFormComponent } from "../../components/cipa-form/cipa-form.component";
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { passwordValidator } from '../../utils/passordRegex';

@Component({
  selector: 'app-register-page',
  imports: [CipaFormComponent,ReactiveFormsModule],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent {
  loginForm: FormGroup<{
    userName: FormControl<string|null>,
    userEmail:FormControl<string|null>,
    userPassword:FormControl<string|null>
  }>;
  myEmailRegex :RegExp= /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      userName: this.fb.control<string|null>('', [Validators.required, Validators.minLength(3)]),
      userEmail: this.fb.control<string|null>('',[Validators.required,  Validators.pattern(this.myEmailRegex)]),
      userPassword: this.fb.control<string|null>('',[Validators.required, passwordValidator()])
    });
  }



  takeResult(result:number){
    console.log("Resultado do evento emitido: ", result);
  }
}
