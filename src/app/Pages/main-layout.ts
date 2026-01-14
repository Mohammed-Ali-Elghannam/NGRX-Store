import { Component, inject, OnInit } from '@angular/core';
import { Header } from "../Components/header";
import { Footer } from "../Components/footer";
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { cartActions } from '../Core/Store/cart/cart-actions';


@Component({
  selector: 'app-main-layout',
  imports: [Header, Footer, RouterOutlet],
  template: `
    <app-header/>
    <div class="flex-1 container mx-auto">
      <router-outlet/>
    </div>
    <app-footer/>
  `,
  host: {
    class: 'min-h-screen flex flex-col'
  },
  styles: ``,
})
export class MainLayout implements OnInit {

  private readonly store = inject(Store);

  ngOnInit(): void {
      this.store.dispatch(cartActions.loadCart());
  }
}
