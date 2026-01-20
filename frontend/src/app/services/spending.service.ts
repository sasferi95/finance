import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Spending, CreateSpendingRequest, UpdateSpendingRequest } from '../models/spending.model';

@Injectable({
  providedIn: 'root'
})
export class SpendingService {
  private apiUrl = 'http://localhost:5287/api/spendings';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Spending[]> {
    return this.http.get<Spending[]>(this.apiUrl);
  }

  getById(id: number): Observable<Spending> {
    return this.http.get<Spending>(`${this.apiUrl}/${id}`);
  }

  create(request: CreateSpendingRequest): Observable<Spending> {
    return this.http.post<Spending>(this.apiUrl, request);
  }

  update(id: number, request: UpdateSpendingRequest): Observable<Spending> {
    return this.http.put<Spending>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getMonthlyTotal(): Observable<{ monthlyRecurring: number; oneTime: number; total: number }> {
    return this.http.get<{ monthlyRecurring: number; oneTime: number; total: number }>(`${this.apiUrl}/monthly-total/calculate`);
  }
}
