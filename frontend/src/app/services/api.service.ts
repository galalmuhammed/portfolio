import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8000/portfolio';

  constructor(private http: HttpClient) { }

  get<T>(endpoint: string): Observable<T[]> {
    return this.http.get<T[]>(`${this.baseUrl}/${endpoint}/get`);
  }

  getById<T>(endpoint: string, id: string): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}/get/${id}`);
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}/add`, data);
  }

  put<T>(endpoint: string, id: string, data: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}/update/${id}`, data);
  }

  delete<T>(endpoint: string, id: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}/delete/${id}`);
  }

  postWithFile<T>(endpoint: string, data: FormData): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}/add`, data);
  }

  putWithFile<T>(endpoint: string, id: string, data: FormData): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}/update/${id}`, data);
  }
}
