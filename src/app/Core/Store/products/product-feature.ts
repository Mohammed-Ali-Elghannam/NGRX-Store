import { createFeature, createReducer, on } from "@ngrx/store";
import { Product } from "../../Types/product-type"
import { productActions } from "./product-actions";


export type ProductState = {
        products: Product[];
        filteredProducts: Product[];
        searchQuery: string | null;
        error:string | null;
        loading:boolean
}

export const initialProductState:ProductState = {
        products:[],
        filteredProducts:[],
        searchQuery:null,
        error:null,
        loading:false

}

export const productFeature = createFeature({
        name:'products',
        reducer: createReducer(
                initialProductState,

                on(productActions.loadProducts ,(state) =>({
                        ...state,
                        loading:true
                })),

                on(productActions.loadProductsSuccess ,(state , {products}) =>({
                        ...state,
                        products,
                        filteredProducts:products,
                        loading:false,
                })),

                on(productActions.loadProductsFailure ,(state , {error}) =>({
                        ...state,
                        error,
                        loading:false,
                })),

                on(productActions.search,(state , {searchQuery}) => {
                        const filteredProducts = state.products.filter(
                                (p) => p.title.toLowerCase().includes(searchQuery.toLowerCase())
                        );
                        return {
                                ...state,
                                searchQuery,
                                filteredProducts,
                        }
                }
        )
        )
})