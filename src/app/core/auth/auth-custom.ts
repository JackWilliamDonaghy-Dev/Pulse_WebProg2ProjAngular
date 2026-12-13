import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegisterUserDto, User } from '../models/user';

@Injectable({
    providedIn: 'root',
})
export class AuthCustomService {
    private readonly apiUrl = 'http://localhost:3000/api/v1/auth';

    private http = inject(HttpClient);

    addUser(user: RegisterUserDto): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/register`, user);
    }
}