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
    <div class="flex items-center justify-between h-16 gap-4">
      <div class="flex items-center gap-4">
        <a routerLink="/" class="text-xl font-bold text-indigo-400 cursor-pointer">NGRX-STORE</a>
      </div>

      <!-- <div class="hidden md:flex flex-1 max-w-xl">
        <div class="relative w-full">
          <input
            type="text"
            placeholder="Search products..."
            class="text-white hover:text-gray-300 hover:bg-white/10"
          />
        </div>
      </div> -->

      <!-- Right: Actions -->
      <div class="flex items-center gap-4">

      <button routerLink="/cart" appButton variant="ghost" type="button" class="text-white relative hover:text-gray-300 hover:bg-white/10">
        <lucide-icon [img]="icons.ShoppingCart" class="size-5" ></lucide-icon>   
          <span
            class="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {{ cartCount()}}
          </span>
        </button>

        <button routerLink="/profile" appButton variant="ghost" type="button" class="text-white hover:text-gray-300 hover:bg-white/10">
        <lucide-icon [img]="icons.User" class="size-5 mr-2" ></lucide-icon>  
        Profile
        </button>

        <button routerLink="/login" (click)="logout()" appButton variant="ghost" type="button" class="text-white hover:text-gray-300 hover:bg-white/10">
          <lucide-icon [img]="icons.LogOut" class="size-5 mr-2"></lucide-icon>  
        Logout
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
