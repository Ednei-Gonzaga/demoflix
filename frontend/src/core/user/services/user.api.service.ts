import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TokenService } from '../../auth/login/service/token.service';
import { Observable } from 'rxjs';
import { UserProfileResponse } from '../model/user.api.model';
import { serverBackend } from '../../../environments/addess.url.api';

@Injectable({
  providedIn: 'root',
})
export class UserApiService {
  private tokenService = inject(TokenService);

  private http = inject(HttpClient);

  private header = new HttpHeaders({
    'Authorization': `Bearer ${this.tokenService.findToken()}`
  });


  findProfileUser(): Observable<UserProfileResponse>{
    return this.http.get<UserProfileResponse>(serverBackend + "/usuario/resumo-perfil", {headers: this.header });
  }

  deleteUserAccount(): Observable<any> {
    return this.http.delete(serverBackend + "/usuario/delete", {headers: this.header});
  }


}
