import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="bg-gray-900 text-gray-300">
  <div class="max-w-7xl mx-auto px-6 py-12">

    <!-- Top section -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

      <!-- Brand -->
      <div class="lg:col-span-2">
        <h2 class="text-2xl font-bold text-white">NGRX-Store</h2>
        <p class="mt-4 text-sm text-gray-400 leading-relaxed">
          Your one-stop destination for quality products, great deals, and fast delivery.
        </p>
      </div>

      <!-- Links -->
      <div>
        <h3 class="text-sm font-semibold text-white uppercase tracking-wide mb-4">
          Shop
        </h3>
        <ul class="space-y-2 text-sm">
          <li><a routerLink="/products" class="hover:text-white">Men</a></li>
          <li><a routerLink="/products" class="hover:text-white">Women</a></li>
          <li><a routerLink="/products" class="hover:text-white">Kids</a></li>
          <li><a routerLink="/products" class="hover:text-white">Accessories</a></li>
        </ul>
      </div>

      <div>
        <h3 class="text-sm font-semibold text-white uppercase tracking-wide mb-4">
          Company
        </h3>
        <ul class="space-y-2 text-sm">
          <li><a routerLink="/products" class="hover:text-white">About Us</a></li>
          <li><a routerLink="/products" class="hover:text-white">Careers</a></li>
          <li><a routerLink="/products" class="hover:text-white">Press</a></li>
          <li><a routerLink="/products" class="hover:text-white">Blog</a></li>
        </ul>
      </div>

      <div>
        <h3 class="text-sm font-semibold text-white uppercase tracking-wide mb-4">
          Support
        </h3>
        <ul class="space-y-2 text-sm">
          <li><a routerLink="/products" class="hover:text-white">Help Center</a></li>
          <li><a routerLink="/products" class="hover:text-white">Returns</a></li>
          <li><a routerLink="/products" class="hover:text-white">Shipping</a></li>
          <li><a routerLink="/products" class="hover:text-white">Contact</a></li>
        </ul>
      </div>
    </div>

    <!-- Divider -->
    <div class="border-t border-gray-800 my-10"></div>

    <!-- Bottom section -->
    <div class="flex flex-col md:flex-row items-center justify-between gap-6">

      <!-- Copyright -->
      <p class="text-sm text-gray-400">
        © 2025 NGRX-Store. All rights reserved.
      </p>

    </div>

  </div>
</footer>

  `,
  styles: ``,
})
export class Footer {

}
