import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Professor } from '@core/models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProfessoresService {
  private readonly apiUrl = `${environment.apiBaseUrl}/professores`;

  constructor(private readonly http: HttpClient) {}

  listar(): Observable<Professor[]> {
    return this.http.get<Professor[]>(this.apiUrl);
  }

  criar(payload: Omit<Professor, 'id'>): Observable<Professor> {
    return this.http.post<Professor>(this.apiUrl, payload);
  }

  atualizar(id: number, payload: Partial<Professor>): Observable<Professor> {
    return this.http.patch<Professor>(`${this.apiUrl}/${id}`, payload);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
