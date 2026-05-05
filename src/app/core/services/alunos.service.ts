import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Aluno } from '@core/models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AlunosService {
  private readonly apiUrl = `${environment.apiBaseUrl}/alunos`;

  constructor(private readonly http: HttpClient) {}

  listar(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.apiUrl);
  }

  criar(payload: Omit<Aluno, 'id'>): Observable<Aluno> {
    return this.http.post<Aluno>(this.apiUrl, payload);
  }

  atualizar(id: number, payload: Partial<Aluno>): Observable<Aluno> {
    return this.http.patch<Aluno>(`${this.apiUrl}/${id}`, payload);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
