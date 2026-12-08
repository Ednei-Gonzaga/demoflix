import { inject, Injectable, signal } from "@angular/core";
import { UserApiService } from "../../../../../core/user/services/user.api.service";
import { UserProfileResponse } from "../../../../../core/user/model/user.api.model";
import { toSignal } from "@angular/core/rxjs-interop";
import { catchError, of } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class MenuApiRequestService{
    private userApiService = inject(UserApiService);



    findProfileUser(){
        return toSignal(this.userApiService.findProfileUser().pipe(
            catchError(error => {
                return of({
                    id:0,
                    nome: "Meu Perfil",
                    email:""
                })
            })
        ), {
            initialValue:{
                id: 0,
                nome: "",
                email: ""
            }
        })
    }

    deleteUserAccount(){
        return this.userApiService.deleteUserAccount();
    }

}