import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { IAuthRepository, RegisterData } from '../domain/models/iauth.repository';
import { UserModel } from '../domain/models/user.model';
import { CredentialModel } from '../domain/models/credential.model';
import { UserRole } from '../domain/models/user-role.enum';

@Injectable({
  providedIn: 'root'
})
export class AuthAPIService implements IAuthRepository {

  // 🔹 Simular un usuario actual sin necesidad de token
  private currentUserSubject = new BehaviorSubject<UserModel | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Si quieres arrancar la app con un usuario por defecto (opcional):
    const defaultUser: UserModel = {
      id: '1',
      nombres: 'Supervisor Demo',
      email: 'acuicultors1@demo.com',
      pass:"12345678",
      role: UserRole.Acuicultor
    };
    this.currentUserSubject.next(defaultUser);
  }

  // 🔹 Ya no hace llamada HTTP — solo simula registro
  register(data: RegisterData): Observable<UserModel> {
    const newUser: UserModel = {
      id: '2',
      nombres: data.nombres,
      email: data.email,
         pass:data.password,
      role: data.rol
    };
    this.currentUserSubject.next(newUser);
    return of(newUser);
  }

  // 🔹 Ya no hace login real — solo simula usuario autenticado
  login(credentials: CredentialModel): Observable<UserModel> {
    const mockUser: UserModel = {
      id: '1',
      nombres: 'Usuario Demo',
      email: credentials.email,
         pass:credentials.password,
      role: UserRole.Supervisor,
    };
    this.currentUserSubject.next(mockUser);
    return of(mockUser);
  }

  logout(): void {
    this.currentUserSubject.next(null);
  }

  getLoggedUser(): UserModel | null {
    return this.currentUserSubject.getValue();
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.getValue();
  }
}
