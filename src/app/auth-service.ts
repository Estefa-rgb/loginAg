import { Injectable, signal, computed } from '@angular/core';
export interface SessionUser {
  id: number,
  name: string, 
  email: string
}

export interface userData extends SessionUser{
  password: string
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  mockUser: userData[] = [
    {id:1, name:'Estefania', email: 'admin@demo.com', password: '123456'},
    {id:2, name:'Jorge', email: 'user@demo.com', password: 'abcdef'},
  ]

  private readonly storageKey = 'session_user';

  private readonly _currentUser = signal<SessionUser | null>(this.readFromStorage());

  readonly currentUser = computed(() => this._currentUser());
  readonly isAuthenticared = computed(() => this._currentUser() !==null);

  login(email: string, password: string){
    const existe = this.mockUser.find(
      u =>
        u.email.toLowerCase() === email.toLocaleLowerCase().trim() &&
        u.password.toLowerCase() === password.toLocaleLowerCase().trim() 
    );

    if(!existe) return false;
    
      const sessionUser : SessionUser = {
        id: existe.id,
        name: existe.name,
        email: existe.email
      };
    
    localStorage.setItem(this.storageKey,JSON.stringify(sessionUser));
    this._currentUser.set(sessionUser);

      return true;
  }
  readFromStorage() : SessionUser | null {
    const user = localStorage.getItem(this.storageKey);

    if(!user) return null; 

    try{
      return JSON.parse(user) as SessionUser;
    }catch{
      localStorage.removeItem(this.storageKey);
      return null; 
    }
  }

  logout() : void{
    this._currentUser.set(null);
    localStorage.removeItem(this.storageKey);
  }

}
