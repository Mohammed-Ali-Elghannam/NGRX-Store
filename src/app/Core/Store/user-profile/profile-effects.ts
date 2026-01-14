import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { ProfileApi } from "../../Services/profile-api";
import { catchError, map, of, switchMap } from "rxjs";
import { profileActions } from "./profile-actions";


export const profileEffects = createEffect(
        (
                actions$ = inject(Actions),
                profileApi = inject(ProfileApi)
        ) => {
                return actions$.pipe(
                        ofType(profileActions.loadProfile),
                        switchMap(({userId}) => {
                                return profileApi.getUserProfile(userId).pipe(
                                        map((userProfile) => profileActions.loadProfileSuccess({userProfile})),
                                        catchError((error) => of(profileActions.loadProfileFailure({error:error.message})))
                                )
                        })
                )
        },
        {
                functional:true
        }
)