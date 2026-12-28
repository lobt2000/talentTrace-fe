import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IRequest } from 'src/app/shared/interfaces/common/common.interface';

@Injectable({
  providedIn: 'root',
})
export class CandidatesService {
  constructor(private http: HttpClient) {}

  getAllScoreOptions(): Observable<IRequest> {
    return this.http.get<IRequest>('/api/v1/options/score');
  }

  getAllStageOptions(): Observable<IRequest> {
    return this.http.get<IRequest>('/api/v1/options/stage');
  }

  createScoreOption(body): Observable<IRequest> {
    return this.http.post<IRequest>('/api/v1/options/score', body);
  }

  createStageOption(body): Observable<IRequest> {
    return this.http.post<IRequest>('/api/v1/options/stage', body);
  }

  getAllCandidates(): Observable<IRequest> {
    return this.http.get<IRequest>('/api/v1/candidates');
  }

  getCandidate(id: string, type: 'form' | 'stages'): Observable<IRequest> {
    return this.http.get<IRequest>(`/api/v1/candidates/${id}`, {
      params: { type },
    });
  }

  createCandidate(body: FormData): Observable<IRequest> {
    return this.http.post<IRequest>('/api/v1/candidates', body);
  }

  updateCandidate(id: string, body: FormData): Observable<IRequest> {
    return this.http.patch<IRequest>(`/api/v1/candidates/${id}`, body);
  }

  /** Puts the candidates on a vacancy. */
  updateAllCandidates(vacancyId: string, body): Observable<IRequest> {
    return this.http.patch<IRequest>('/api/v1/candidates', {
      vacancyId,
      ...body,
    });
  }

  deleteCandidate(id: string) {
    return this.http.delete(`/api/v1/candidates/${id}`);
  }
}
