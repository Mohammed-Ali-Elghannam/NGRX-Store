import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from './button';
import { LucideAngularModule, Mail, Phone, User, MapPin, ShoppingCart, LogOut } from 'lucide-angular';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { cartFeature } from '../Core/Store/cart/cart-feature';
import { authActions } from '../Core/Store/auth/auth-actions';
@Component({
  selector: 'app-header',
  imports: [RouterLink, Button,LucideAngularModule],
  template: `
 <header class="bg-slate-900 shadow-lg border-b text-white sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4">

    <!-- Top bar -->
    <div class="flex items-center justify-between h-14 sm:h-16">

      <!-- Logo -->
      <a
        routerLink="/"
        class="text-lg sm:text-xl font-bold text-indigo-400 cursor-pointer whitespace-nowrap">
        NGRX-STORE
      </a>

      <!-- Right Actions -->
      <div class="flex items-center gap-1 sm:gap-3">

        <!-- Cart -->
        <button
          routerLink="/cart"
          appButton
          variant="ghost"
          type="button"
          class="relative p-2 sm:px-3 text-white hover:text-gray-300 hover:bg-white/10 rounded-lg">

          <lucide-icon [img]="icons.ShoppingCart" class="size-5"></lucide-icon>

          <span
            class="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {{ cartCount() }}
          </span>
        </button>

        <!-- Profile -->
        <button
          routerLink="/profile"
          appButton
          variant="ghost"
          type="button"
          class="flex items-center p-2 sm:px-3 text-white hover:text-gray-300 hover:bg-white/10 rounded-lg">

          <lucide-icon [img]="icons.User" class="size-5 sm:mr-2"></lucide-icon>

          <!-- Hide text on mobile -->
          <span class="hidden sm:inline">Profile</span>
        </button>

        <!-- Logout -->
        <button
          routerLink="/login"
          (click)="logout()"
          appButton
          variant="ghost"
          type="button"
          class="flex items-center p-2 sm:px-3 text-white hover:text-gray-300 hover:bg-white/10 rounded-lg">

          <lucide-icon [img]="icons.LogOut" class="size-5 sm:mr-2"></lucide-icon>

          <!-- Hide text on mobile -->
          <span class="hidden sm:inline">Logout</span>
        </button>

      </div>
    </div>

  </div>
</header>

  `,
  styles: ``,
})
export class Header {
  protected readonly icons = {ShoppingCart, User, LogOut};

  private readonly store = inject(Store);
  protected readonly cartCount = toSignal(this.store.select(cartFeature.selectCartCount),{
    initialValue:0
  });

  protected logout(){
    this.store.dispatch(authActions.logout())
  }
}
