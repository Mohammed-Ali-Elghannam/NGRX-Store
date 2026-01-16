import { Component, inject, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Button } from '../../Components/button';
import { form, Field, required, minLength, email } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { FormErrors } from '../../Components/form-errors';
import { Store } from '@ngrx/store';
import { authActions } from '../../Core/Store/auth/auth-actions';
import { authFeatures } from '../../Core/Store/auth/auth-feature';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-login',
  imports: [RouterLink, Button, Field, FormsModule, FormErrors],
  template: `
    
  <div
  class="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg bg-white rounded-xl shadow-lg p-6 sm:p-8 mx-auto">
    
    <!-- Header -->
    <div class="text-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Welcome Back</h1>
      <p class="text-gray-500 text-sm mt-1">Sign in to your account</p>
    </div>

    <!-- Form -->
    <form (ngSubmit)="onSubmit($event)" class="space-y-5 p-2">
      <!-- UserName -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          UserName
        </label>
        <input
          type="text"
          [field]="loginForm.username"
          placeholder="Muhammed Ali"
          class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <app-form-errors [control]="loginForm.username()" ></app-form-errors>
      </div>

      <!-- Password -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          [field]="loginForm.password"
          placeholder="••••••••"
          class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <app-form-errors [control]="loginForm.password()" ></app-form-errors>
        
      </div>

      <!-- Button -->
      <button
        appButton
        size="md"
        type="submit"
        class="w-full"
        [disabled]="loginForm().invalid() || isLoading()"
      >
        {{ isLoading() ? 'Signing In...' : 'Sign In'}}
      </button>
    </form>

    <!-- Footer -->
    <p class="text-center text-sm text-gray-500 mt-6">
      Don’t have an account?
      <a routerLink="/register" class="text-indigo-600 hover:underline font-medium">
        Register
      </a>
    </p>
  </div>


  `,
  host: {
    class: 'min-h-screen flex items-center justify-center bg-gray-100 py-10',
  },
  styles: ``,
})
export class Login {
  loginModel = signal({
    username: 'johnd',
    password: 'm38rmF$'
  });

  loginForm = form(this.loginModel, (rootPath) => {
    required(rootPath.username, { message: "UserName Is Required" });
    minLength(rootPath.username, 5, { message: "UserName must be 5 characters at least" });
    required(rootPath.password, { message: "Password Is Required" });
    minLength(rootPath.password, 6, { message: "Password must be 6 characters at least" });
  });

  private readonly store = inject(Store);
  protected readonly isLoading = toSignal(this.store.select(authFeatures.selectIsLoading));

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.loginForm().valid()) {
      console.log("login Data", this.loginForm().value());
      this.store.dispatch(authActions.login(this.loginForm().value()));
    } else {
      console.log("form is not falid");
    }
  }
}
