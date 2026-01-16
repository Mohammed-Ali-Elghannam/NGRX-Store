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
    <div class="p-6 sm:p-8">

  <!-- Header -->
  <div
    class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">

    <!-- Title -->
    <h1 class="text-2xl sm:text-3xl font-bold text-slate-900">
      Products
    </h1>

    <!-- Search -->
    <div class="w-full sm:w-auto">
      <input
        [(ngModel)]="searchQuery"
        (ngModelChange)="onSearch($event)"
        class="w-full sm:w-72 p-2.5 border border-slate-200 rounded-lg
               focus:outline-none focus:ring-2 focus:ring-slate-500"
        type="text"
        placeholder="Search products..."
      />
    </div>
  </div>

  <!-- Loading -->
  @if (loading()) {
    <div class="flex items-center justify-center py-10">
      <p class="text-slate-600 text-sm sm:text-base">
        Loading products...
      </p>
    </div>
  }

  <!-- Empty -->
  @if (products()?.length === 0 && !loading()) {
    <div class="flex items-center justify-center py-10">
      <p class="text-slate-600 text-sm sm:text-base">
        No products available.
      </p>
    </div>
  }

  <!-- Grid -->
  @else {
    <div
      class="grid gap-4 sm:gap-6
             grid-cols-1
             sm:grid-cols-2
             md:grid-cols-3
             lg:grid-cols-4">

      @for (product of products(); track product.id) {
        <app-product-card
          [product]="product"
          (addToCart)="onAddToCart($event)" />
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

  onSearch(query: string) {
    this.store.dispatch(productActions.search({ searchQuery: query }));
  }

  ngOnInit(): void {
    this.store.dispatch(productActions.loadProducts());
  }

  onAddToCart(product: Product) {
    this.store.dispatch(cartActions.addToCart({ product }))
  }

}
