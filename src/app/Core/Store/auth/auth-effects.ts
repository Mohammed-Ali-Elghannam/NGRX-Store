import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AuthApi } from "../../Services/auth-api";
import { Router } from "@angular/router";
import { authActions } from "./auth-actions";
import { catchError, map, of, switchMap } from "rxjs";
import { MyStorage } from "../../Services/my-storage";
import { extractToken } from "../../Util/extract-token";
import { NgToastService } from "ng-angular-popup";


export const loginEffect = createEffect(
        (
                actions$ = inject(Actions),
                authApi = inject(AuthApi),
                router = inject(Router),
                myStorage = inject(MyStorage),
                toast = inject(NgToastService),
        ) => {
                return actions$.pipe(
                        ofType(authActions.login),
                        switchMap((loginRequest) => {
                                return authApi.login(loginRequest).pipe(
                                        map((response) => {
                                                router.navigateByUrl('/products');
                                                toast.success('Login Successful','SUCCESS');
                                                myStorage.setItem('token', response.token);
                                                const payload = extractToken(response.token);
                                                if(payload){
                                                        return authActions.loginSuccess({ token: response.token ,userId:payload.sub });
                                                }else{
                                                        return authActions.loginSuccess({ token: response.token ,userId:null });
                                                }
                                                
                                        }),
                                        catchError((error) => {
                                                toast.danger('Failed To Login','ERROR');
                                                return of(authActions.loginFailure({ error: error.message }));
                                        })
                                )
                        })
                )
        },
        {
                functional: true
        }
);

export const registerEffect = createEffect(
        (
                actions$ = inject(Actions),
                authApi = inject(AuthApi),
                router = inject(Router),
                toast = inject(NgToastService),

        ) => {
                return actions$.pipe(
                        ofType(authActions.register),
                        switchMap((registerRequest) => {
                                return authApi.register(registerRequest).pipe(
                                        map(() => {
                                                router.navigateByUrl('/login');
                                                toast.success('Register Successful','SUCCESS');
                                                return authActions.registerSuccess();
                                        }),
                                        catchError((error) => {
                                                 toast.danger('Failed To Register','ERROR');
                                                return of(authActions.registerFailure({ error: error.message }));
                                        })
                                )
                        })
                )
        },
        {
                functional: true
        }
);

export const logoutEffect = createEffect(
        (
                actions$ = inject(Actions),
                router = inject(Router),
                myStorage = inject(MyStorage),
                toast = inject(NgToastService),
        ) => {
                return actions$.pipe(
                        ofType(authActions.logout),
                        map(() => {
                                myStorage.removeItem('token');
                                router.navigateByUrl('/login');
                                toast.success('Logout Successfully' , 'SUCCESS');
                                return authActions.logoutSuccess();
                        })
                )
        },
        {
                functional: true
        }
);