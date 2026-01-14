import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Product } from "../../Types/product-type";


export const productActions = createActionGroup({
        source:'Products',
        events: {
                loadProducts: emptyProps(),
                loadProductsSuccess: props<{products:Product[]}>(),
                loadProductsFailure: props<{error:string}>(),

                search: props<{searchQuery:string}>(),
        }
})