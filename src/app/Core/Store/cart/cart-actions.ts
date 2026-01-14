import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { CartItem } from "../../Types/cart-type";
import { Product } from "../../Types/product-type";


export const cartActions = createActionGroup({
        source:'Cart',
        events:{
                loadCart: emptyProps(),
                loadCartSuccess: props<{items : CartItem[]}>(),
                loadCartFailure: props<{error:string}>(),

                addToCart: props<{product: Product}>(),
                addToCartSuccess: props<{product: Product}>(),
                addToCartFailure: props<{error:string}>(),

                removeFromCart: props<{productId:number}>(),

                updateQuantity: props<{productId:number , quantity:number}>(),

                clearCart: emptyProps()

        }
})