import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Nota } from '@core/models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class NotasService {
  private readonly apiUrl = `${environment.apiBaseUrl}/notas`;

  constructor(private readonly http: HttpClient) {}

  listar(): Observable<Nota[]> {
    return this.http.get<Nota[]>(this.apiUrl);
  }

  criar(payload: Omit<Nota, 'id'>): Observable<Nota> {
    return this.http.post<Nota>(this.apiUrl, payload);
  }

  atualizar(id: number, payload: Partial<Nota>): Observable<Nota> {
    return this.http.patch<Nota>(`${this.apiUrl}/${id}`, payload);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
