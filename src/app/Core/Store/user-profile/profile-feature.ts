import { createFeature, createReducer, on } from "@ngrx/store";
import { UserProfile } from "../../Types/profile-type"
import { profileActions } from "./profile-actions";


export type ProfileState ={
        userProfile: UserProfile | null;
        loading:boolean;
        error: string | null;
};

export const initialProfileState:ProfileState  = {
        userProfile:null,
        loading:false,
        error:null
};

export const profileFeature = createFeature({
        name:'profile',
        reducer: createReducer(
                initialProfileState,
                on(profileActions.loadProfile ,(state)=>({
                        ...state,
                        loading:true,
                })),

                on(profileActions.loadProfileSuccess ,(state , {userProfile})=>({
                        ...state,
                        userProfile,
                        loading:false,
                })),

                on(profileActions.loadProfileFailure ,(state , {error})=>({
                        ...state,
                        loading:false,
                        error
                })),
        )
})