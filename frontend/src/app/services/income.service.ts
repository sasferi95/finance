import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Income, CreateIncomeRequest, UpdateIncomeRequest } from '../models/income.model';

@Injectable({
  providedIn: 'root'
})
export class IncomeService {
  private apiUrl = 'http://localhost:5287/api/incomes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Income[]> {
    return this.http.get<Income[]>(this.apiUrl);
  }

  getById(id: number): Observable<Income> {
    return this.http.get<Income>(`${this.apiUrl}/${id}`);
  }

  create(request: CreateIncomeRequest): Observable<Income> {
    return this.http.post<Income>(this.apiUrl, request);
  }

  update(id: number, request: UpdateIncomeRequest): Observable<Income> {
    return this.http.put<Income>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getMonthlyTotal(): Observable<{ monthlyRecurring: number; oneTime: number; total: number }> {
    return this.http.get<{ monthlyRecurring: number; oneTime: number; total: number }>(`${this.apiUrl}/monthly-total/calculate`);
  }
}
