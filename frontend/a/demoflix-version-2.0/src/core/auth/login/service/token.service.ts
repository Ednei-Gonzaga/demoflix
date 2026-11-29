import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenService {

  findToken(): string | null {
    return localStorage.getItem("token");
  }
  
}
