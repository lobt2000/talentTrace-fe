import { Injectable } from '@angular/core';
import { UserType } from '../shared/constansts/user-type.model';

export interface IToken {
  access_token: string;
  token_type: string;
}

const KEYS = { token: 'userAuth', type: 'userType', user: 'userData' };

/** The signed-in user, kept in localStorage so that a reload stays signed in. */
@Injectable({
  providedIn: 'root',
})
export class SessionService {
  get token(): IToken | null {
    return this.read(KEYS.token);
  }

  get user(): any {
    return this.read(KEYS.user);
  }

  get userType(): UserType | null {
    return localStorage.getItem(KEYS.type) as UserType | null;
  }

  get isSignedIn(): boolean {
    return !!this.token?.access_token && !!this.userType;
  }

  setToken({ access_token, token_type }: IToken) {
    localStorage.setItem(
      KEYS.token,
      JSON.stringify({ access_token, token_type }),
    );
  }

  setUser(user) {
    localStorage.setItem(KEYS.type, user.role);
    localStorage.setItem(KEYS.user, JSON.stringify(user));
  }

  /** Leaves other settings, such as the language, in place. */
  clear() {
    Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
  }

  private read(key: string) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }
}
