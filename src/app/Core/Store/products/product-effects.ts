import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { ProductApi } from "../../Services/product-api";
import { productActions } from "./product-actions";
import { catchError, map, of, switchMap } from "rxjs";


export const productEffect = createEffect(
        (
                actions$ = inject(Actions),
                productApi = inject(ProductApi)
        ) => {
                return actions$.pipe(
                        ofType(productActions.loadProducts),
                        switchMap(()=>{
                                return productApi.getProducts()
                                .pipe(
                                        map((products)=> productActions.loadProductsSuccess({products})),
                                        catchError((error)=> of(productActions.loadProductsFailure({error:error.message})))
                                )
                        })
                )
        },{
                functional:true
        }
)