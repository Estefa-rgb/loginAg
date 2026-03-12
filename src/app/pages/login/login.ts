import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth-service';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatIconModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router)

  loginError = false; // NUEVO
  showPassword = false; // NUEVO

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  get email() {
    return this.form.controls.email;
  }

  get password() {
    return this.form.controls.password;
  }

  togglePassword() { // NUEVO
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    // if (this.form.invalid) {
    //   this.form.markAllAsDirty();
    //   return

    const { email, password } = this.form.getRawValue();
    const valido = this.auth.login(email!, password!);

    if (valido) {
      this.loginError = false; // NUEVO
      this.router.navigateByUrl('/home');
      return;
    }

    this.loginError = true; // NUEVO
  }
}