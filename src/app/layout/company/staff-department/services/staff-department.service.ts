import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IRequest } from 'src/app/shared/interfaces/common/common.interface';

@Injectable({
  providedIn: 'root',
})
export class StaffDepartmentService {
  constructor(private http: HttpClient) {}

  getAllEmployees(): Observable<IRequest> {
    return this.http.get<IRequest>('/api/v1/employees');
  }

  getEmployee(id: string): Observable<IRequest> {
    return this.http.get<IRequest>(`/api/v1/employees/${id}`);
  }

  createEmployee(body): Observable<IRequest> {
    return this.http.post<IRequest>('/api/v1/employees', body);
  }

  updateEmployee(id: string, body): Observable<IRequest> {
    return this.http.patch<IRequest>(`/api/v1/employees/${id}`, body);
  }

  deleteEmployee(id: string) {
    return this.http.delete(`/api/v1/employees/${id}`);
  }
}
