import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { MyStorage } from "../../Services/my-storage";
import { cartActions } from "./cart-actions";
import { map, tap, withLatestFrom } from "rxjs";
import { Store } from "@ngrx/store";
import { cartFeature } from "./cart-feature";
import { ToastrService } from "ngx-toastr";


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
                toast = inject(ToastrService),
        ) => {
                return actions$.pipe(
                        ofType(cartActions.addToCart),
                        map(({ product }) => {
                                //toast.success('Product Added To Cart',"SUCCESS");
                                return cartActions.addToCartSuccess({ product })}
                        )
                );
        }, {
        functional: true
}
)

export const persistCartEffect = createEffect(
        (
                actions$ = inject(Actions),
                storage = inject(MyStorage),
                store = inject(Store),
                toast = inject(ToastrService),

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
                                toast.success('Operation Done Successfully',"SUCCESS");
                                storage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
                        })
                );
        }, {
        functional: true,
        dispatch: false
}
)