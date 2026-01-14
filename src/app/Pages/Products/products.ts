import { Component, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { productActions } from '../../Core/Store/products/product-actions';
import { toSignal } from '@angular/core/rxjs-interop';
import { productFeature } from '../../Core/Store/products/product-feature';
import { ProductCard } from "../../Components/product-card";
import { FormsModule } from '@angular/forms';
import { Product } from '../../Core/Types/product-type';
import { cartActions } from '../../Core/Store/cart/cart-actions';



@Component({
  selector: 'app-products',
  imports: [FormsModule, ProductCard],
  template: `
    <div class="py-8">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-bold text-slate-900 mb-8">Products</h1>
        <div class="search">
          <input
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearch($event)"
            class="w-72 p-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-slate-500"
            type="text"
            placeholder="Search products..."
          />
        </div>
      </div>

      @if(loading()) {
      <div class="flex items-center justify-center">
        <p>Loading product...</p>
      </div>
      } @if(products()?.length === 0 && !loading()) {
      <div class="flex items-center justify-center">
        <p>No products available.</p>
      </div>
      } @else {
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        @for (product of products(); track product.id) {
          <app-product-card (addToCart)="onAddToCart($event)" [product]="product" />
        <!-- <app-product-card (addToCart)="onAddToCart($event)" [product]="product" /> -->
        }
      </div>
      }
    </div>
  `,
  styles: ``,
})
export class Products implements OnInit {

  private readonly store = inject(Store);
  protected readonly products = toSignal(this.store.select(productFeature.selectFilteredProducts));
  protected readonly loading = toSignal(this.store.select(productFeature.selectLoading));

  protected searchQuery = signal('');
  
  onSearch(query:string){
    this.store.dispatch(productActions.search({searchQuery:query}));
  }

  ngOnInit(): void {
    this.store.dispatch(productActions.loadProducts());
  }

  onAddToCart(product:Product){
    this.store.dispatch(cartActions.addToCart({product}))
  }

}
