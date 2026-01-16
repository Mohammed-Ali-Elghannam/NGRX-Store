import { Component, inject, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Button } from '../../Components/button';
import { form, Field, required, minLength, email, validate } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { FormErrors } from '../../Components/form-errors';
import { registerSchema } from './register-schema';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { authFeatures } from '../../Core/Store/auth/auth-feature';
import { authActions } from '../../Core/Store/auth/auth-actions';

@Component({
  selector: 'app-register',
  imports: [RouterLink, Button, FormsModule, FormErrors, Field],
  template: `
    
  <div
  class="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg bg-white rounded-xl shadow-lg p-6 sm:p-8 mx-auto">
    
    <!-- Header -->
    <div class="text-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Welcome To Our App</h1>
      <p class="text-gray-500 text-sm mt-1">register now and keep shopping</p>
    </div>

    <!-- Form -->
    <form class="space-y-5" (ngSubmit)="onSubmit($event)">

      <!-- UsreName -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Username
        </label>
        <input
          type="text"
          [field]="registerForm.username"
          placeholder="Muhammed El-ghannam"
          class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <app-form-errors [control]="registerForm.username()"></app-form-errors>
      </div>

      <!-- Email -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          [field]="registerForm.email"
          placeholder="Gheno@example.com"
          class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <app-form-errors [control]="registerForm.email()"></app-form-errors>
      </div>

      <!-- Password -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          [field]="registerForm.password"
          placeholder="••••••••"
          class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <app-form-errors [control]="registerForm.password()"></app-form-errors>
      </div>

      <!--Confirm Password -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Confirm-Password
        </label>
        <input
          type="password"
          [field]="registerForm.rePassword"
          placeholder="••••••••"
          class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <app-form-errors [control]="registerForm.rePassword()"></app-form-errors>
      </div>

      <!-- Button -->
      <button
        appButton
        size="md"
        type="submit"
        class="w-full"
        [disabled]="registerForm().invalid() || isLoading()"
      >
        Register {{ isLoading() ? 'Registering...' : 'Register'}}
      </button>
    </form>

    <!-- Footer -->
    <p class="text-center text-sm text-gray-500 mt-6">
      Already have an account?
      <a routerLink="/login" class="text-indigo-600 hover:underline font-medium">
        LogIn
      </a>
    </p>
  </div>


  `,
  host: {
    class: 'min-h-screen flex items-center justify-center bg-gray-100 py-10',
  },
  styles: ``,
})
export class Register {
  registerModel = signal({
    username: '',
    email: '',
    password: '',
    rePassword: ''
  });

  registerForm = form(this.registerModel, registerSchema);
  private readonly store = inject(Store);
  protected readonly isLoading = toSignal(this.store.select(authFeatures.selectIsLoading));

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.registerForm().valid()) {
      const id = Date.now();
      const {rePassword , ...rest} = this.registerForm().value();
      const registerRequest = {id , ...rest};
      this.store.dispatch(authActions.register(registerRequest));
      console.log("register Data", this.registerForm().value());
    } else {
      console.log("form is not falid");
    }
  }
}
