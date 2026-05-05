import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Turma } from '@core/models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TurmasService {
  private readonly apiUrl = `${environment.apiBaseUrl}/turmas`;

  constructor(private readonly http: HttpClient) {}

  listar(): Observable<Turma[]> {
    return this.http.get<Turma[]>(this.apiUrl);
  }

  criar(payload: Omit<Turma, 'id'>): Observable<Turma> {
    return this.http.post<Turma>(this.apiUrl, payload);
  }

  atualizar(id: number, payload: Partial<Turma>): Observable<Turma> {
    return this.http.patch<Turma>(`${this.apiUrl}/${id}`, payload);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
