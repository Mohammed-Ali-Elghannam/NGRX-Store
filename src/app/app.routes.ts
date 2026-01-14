import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { productFeature } from './Core/Store/products/product-feature';
import { provideEffects } from '@ngrx/effects';
import * as productEffect from './Core/Store/products/product-effects';
import * as profileEffects from './Core/Store/user-profile/profile-effects';
import * as cartEffects from './Core/Store/cart/cart-effects';
import { profileFeature } from './Core/Store/user-profile/profile-feature';
import { cartFeature } from './Core/Store/cart/cart-feature';
import { authGuard } from './Core/Guards/auth-guard';


export const routes: Routes = [
        {
                path: 'login',
                loadComponent: () => import('./Pages/Login/login').then(m => m.Login),
        },
        {
                path: 'register',
                loadComponent: () => import('./Pages/Register/register').then(m => m.Register),
        },
        {
                path: '',
                loadComponent: () => import('./Pages/main-layout').then(m => m.MainLayout),
                canActivate:[authGuard],
                providers:[provideState(cartFeature),provideEffects(cartEffects)],
                children: [
                        {
                                path: '',
                                redirectTo:'products',
                                pathMatch:'full'
                        },
                        {
                                path: 'products',
                                loadComponent: () => import('./Pages/Products/products').then(m => m.Products),
                                providers:[provideState(productFeature),provideEffects(productEffect)]
                        },
                        {
                                path: 'cart',
                                loadComponent: () => import('./Pages/Cart/cart').then(m => m.Cart),
                        },
                        {
                                path: 'profile',
                                loadComponent: () => import('./Pages/Profile/prfoile').then(m => m.Prfoile),
                                providers:[provideState(profileFeature),provideEffects(profileEffects)]
                        }
                ]
        },

];
