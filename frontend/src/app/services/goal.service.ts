import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Goal, CreateGoalRequest, UpdateGoalRequest } from '../models/goal.model';

@Injectable({
  providedIn: 'root'
})
export class GoalService {
  private apiUrl = 'http://localhost:5287/api/goals';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Goal[]> {
    return this.http.get<Goal[]>(this.apiUrl);
  }

  getById(id: number): Observable<Goal> {
    return this.http.get<Goal>(`${this.apiUrl}/${id}`);
  }

  getByPocketId(pocketId: number): Observable<Goal[]> {
    return this.http.get<Goal[]>(`${this.apiUrl}/pocket/${pocketId}`);
  }

  create(request: CreateGoalRequest): Observable<Goal> {
    return this.http.post<Goal>(this.apiUrl, request);
  }

  update(id: number, request: UpdateGoalRequest): Observable<Goal> {
    return this.http.put<Goal>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
