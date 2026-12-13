import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthCustomService } from '../../../../core/auth/auth-custom';
import { requestError } from '../../../../data/pulse-api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly authService = inject(AuthCustomService);

  readonly saving = signal(false);
  readonly saveError = signal('');
  readonly registered = signal(false);

  readonly registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [
      Validators.required,
      Validators.minLength(6),
      Validators.maxLength(64)
    ]]
  });

  onSubmit() {
    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid || this.saving()) return;

    const user = this.registerForm.getRawValue();

    this.saving.set(true);
    this.saveError.set('');
    this.registered.set(false);

    this.authService.addUser(user).subscribe({
      next: () => {
        this.registered.set(true);
        this.saving.set(false);
        this.registerForm.reset();
      },
      error: (error: unknown) => {
        this.saveError.set(
          requestError(error, 'Could not register your account.')
        );
        this.saving.set(false);
      }
    });
  }
}