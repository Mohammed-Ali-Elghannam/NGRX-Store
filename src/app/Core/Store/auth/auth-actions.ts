import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { LoginRequest, RegisterRequest } from "../../Services/auth-api";



export const authActions = createActionGroup({
        source:"Auth",
        events:{
                login: props<LoginRequest>(),
                loginSuccess: props<{token:string , userId:number | null}>(),
                loginFailure: props<{error:string}>(),

                register: props<RegisterRequest>(),
                registerSuccess: emptyProps(),
                registerFailure:props<{error:string}>(),

                logout: emptyProps(),
                logoutSuccess: emptyProps(),
        }
}) 