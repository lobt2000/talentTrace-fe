import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IRequest } from 'src/app/shared/interfaces/common/common.interface';

@Injectable({
  providedIn: 'root',
})
export class EmployeeDashboardService {
  constructor(private http: HttpClient) {}

  getAllEmployees(): Observable<IRequest> {
    return this.http.get<IRequest>('/api/v1/employees');
  }

  getEmployee(id: string): Observable<IRequest> {
    return this.http.get<IRequest>(`/api/v1/employees/${id}`);
  }

  updateEmployee(id: string, body): Observable<IRequest> {
    return this.http.patch<IRequest>(`/api/v1/employees/${id}`, body);
  }

  getAllPerfomance(id: string): Observable<IRequest> {
    return this.http.get<IRequest>(`/api/v1/employees/${id}/perfomances`);
  }

  getPerfomance(id: string, perfomanceId: string): Observable<IRequest> {
    return this.http.get<IRequest>(
      `/api/v1/employees/${id}/perfomances/${perfomanceId}`,
    );
  }

  createEmployeePerfomace(id: string, body): Observable<IRequest> {
    return this.http.post<IRequest>(
      `/api/v1/employees/${id}/perfomances`,
      body,
    );
  }

  updatePerfomance(perfomanceId: string, body): Observable<IRequest> {
    return this.http.patch<IRequest>(
      `/api/v1/perfomances/${perfomanceId}`,
      body,
    );
  }

  deleteEmployeePerfomance(id: string, perfomanceId: string) {
    return this.http.delete(
      `/api/v1/employees/${id}/perfomances/${perfomanceId}`,
    );
  }

  getPerfomanceFile(id: string): Observable<IRequest> {
    return this.http.get<IRequest>(`/api/v1/perfomances/files?id=${id}`);
  }

  uploadPerfomanceFile(file: {
    id: string;
    data: string;
    perfomanceId: string;
  }): Observable<IRequest> {
    const body = new FormData();
    body.append('file', JSON.stringify(file));
    return this.http.post<IRequest>('/api/v1/perfomances/files', body);
  }

  getAllScoreOptions(): Observable<IRequest> {
    return this.http.get<IRequest>('/api/v1/options/score');
  }

  createScoreOption(body): Observable<IRequest> {
    return this.http.post<IRequest>('/api/v1/options/score', body);
  }
}
