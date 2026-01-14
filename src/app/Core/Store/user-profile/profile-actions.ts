import { createActionGroup, props } from "@ngrx/store";
import { UserProfile } from "../../Types/profile-type";


export const profileActions = createActionGroup({
        source:'Profile',
        events:{
                loadProfile: props<{userId:number}>(),
                loadProfileSuccess: props<{userProfile:UserProfile}>(),
                loadProfileFailure: props<{error:string}>(),
        }
})