import { inject, Injectable } from '@angular/core';
import { API_URL } from '../../app.config';
import { HttpClient } from '@angular/common/http';




export type LoginRequest = {
  username:string;
  password:string;
}

export type RegisterRequest = {
  id:number;
  username:string;
  email:string;
  password:string;
}

export type LoginResponse = {
  token:string
}

@Injectable({
  providedIn: 'root',
})
export class AuthApi {
    private readonly baseApiUrl = inject(API_URL);
    private readonly http = inject(HttpClient);

    login(req : LoginRequest){
      const url = `${this.baseApiUrl}/auth/login`;
      return this.http.post<LoginResponse>(url , req);
    };

    register(req : RegisterRequest){
      const url = `${this.baseApiUrl}/users`;
      return this.http.post<RegisterRequest>(url , req);
    }
}
