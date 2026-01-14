import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { MyStorage } from "../../Services/my-storage";
import { cartActions } from "./cart-actions";
import { map, tap, withLatestFrom } from "rxjs";
import { Store } from "@ngrx/store";
import { cartFeature } from "./cart-feature";


const CART_STORAGE_KEY = 'storage-cart'
export const loadCarEffect = createEffect(
        (
                actions$ = inject(Actions),
                storage = inject(MyStorage),

        ) => {
                return actions$.pipe(
                        ofType(cartActions.loadCart),
                        map(() => {
                                const cartData = storage.getItem(CART_STORAGE_KEY);
                                const items = cartData ? JSON.parse(cartData) : [];
                                return cartActions.loadCartSuccess({ items });
                        })
                )
        }, {
        functional: true
}
)

export const addTocartEffesct = createEffect(
        (
                actions$ = inject(Actions),
        ) => {
                return actions$.pipe(
                        ofType(cartActions.addToCart),
                        map(({ product }) => cartActions.addToCartSuccess({ product }))
                );
        }, {
        functional: true
}
)

export const persistCartEffect = createEffect(
        (
                actions$ = inject(Actions),
                storage = inject(MyStorage),
                store = inject(Store)

        ) => {
                return actions$.pipe(
                        ofType(
                                cartActions.addToCartSuccess,
                                cartActions.updateQuantity,
                                cartActions.clearCart,
                                cartActions.removeFromCart
                        ),
                        withLatestFrom(store.select(cartFeature.selectItems)),
                        tap(([, items]) => {
                                storage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
                        })
                );
        }, {
        functional: true,
        dispatch: false
}
)