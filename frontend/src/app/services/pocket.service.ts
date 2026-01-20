import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pocket, CreatePocketRequest, UpdatePocketRequest } from '../models/pocket.model';

@Injectable({
  providedIn: 'root'
})
export class PocketService {
  private apiUrl = 'http://localhost:5287/api/pockets';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Pocket[]> {
    return this.http.get<Pocket[]>(this.apiUrl);
  }

  getById(id: number): Observable<Pocket> {
    return this.http.get<Pocket>(`${this.apiUrl}/${id}`);
  }

  create(request: CreatePocketRequest): Observable<Pocket> {
    return this.http.post<Pocket>(this.apiUrl, request);
  }

  update(id: number, request: UpdatePocketRequest): Observable<Pocket> {
    return this.http.put<Pocket>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
