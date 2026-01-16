import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { Store } from "@ngrx/store";
import { authFeatures } from "../Store/auth/auth-feature";
import { map } from "rxjs";
import { ToastrService } from "ngx-toastr";



export const authGuard:CanActivateFn = () =>{
        const store = inject(Store);
        const router = inject(Router);
        const toast = inject(ToastrService);
        return store.select(authFeatures.selectIsAuthenticated).pipe(
                map((isAuthenticated) => {
                        if(!isAuthenticated){
                                toast.info('Please login first to continue', 'INFO');
                                return router.createUrlTree(['/login']);
                        }
                        return true;
                })
        )
}