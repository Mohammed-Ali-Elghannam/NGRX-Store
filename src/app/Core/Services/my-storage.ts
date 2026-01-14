import { Injectable } from '@angular/core';
import { extractToken } from '../Util/extract-token';

@Injectable({
  providedIn: 'root',
})
export class MyStorage {

  setItem(key:string, value:string) :void {
    localStorage.setItem(key , value);
  };

  getItem(key:string) : string | null{
    return localStorage.getItem(key);
  };

  removeItem(key:string) : void{
    return localStorage.removeItem(key);
  };

  clear() :void{
    localStorage.clear()
  };

  getUserId() : number | null{
    const token = this.getItem('token');
    if(!token){
      return null;
    }
    const payload = extractToken(token);
    return payload ? payload.sub : null;
  }
}
