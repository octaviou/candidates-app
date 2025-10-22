import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Candidate {
  id: number;
  name: string;
  surname: string;
  seniority: 'junior' | 'senior';
  years: number;
  availability: boolean;
}

export interface CandidatesResponse {
  candidates: Candidate[];
}

export interface PostCandidateResponse {
  name: string;
  surname: string;
  seniority: string;
  years: number;
  availability: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CandidateService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000';
  private candidatesSubject = new BehaviorSubject<CandidatesResponse>({
    candidates: []
  });

  getCandidates(): Observable<CandidatesResponse> {
    return this.http.get<CandidatesResponse>(`${this.baseUrl}/candidates`);
  }

  get candidates$(): Observable<CandidatesResponse> {
    return this.candidatesSubject.asObservable();
  }

  loadCandidates(): void {
    this.getCandidates().subscribe({
      next: (data) => this.candidatesSubject.next(data),
      error: (error) => console.error('Error loading candidates:', error)
    });
  }

  postCandidate(file: File, name: string, surname: string): Observable<PostCandidateResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', name);
    formData.append('surname', surname);
    
    return this.http.post<PostCandidateResponse>(`${this.baseUrl}/candidate`, formData);
  }

  addCandidate(candidateData: PostCandidateResponse): void {
    const currentData = this.candidatesSubject.value;
    const newCandidate: Candidate = {
      id: currentData.candidates.length + 1,
      name: candidateData.name,
      surname: candidateData.surname,
      seniority: candidateData.seniority as 'junior' | 'senior',
      years: candidateData.years,
      availability: candidateData.availability
    };

    const updatedCandidates = [...currentData.candidates, newCandidate];
    const updatedData: CandidatesResponse = {
      candidates: updatedCandidates
    };

    this.candidatesSubject.next(updatedData);
  }
}