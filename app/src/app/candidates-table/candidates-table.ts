import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CandidateService, CandidatesResponse } from '../services/candidate.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-candidates-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatIconModule, MatCardModule],
  templateUrl: './candidates-table.html',
  styleUrl: './candidates-table.scss'
})
export class CandidatesTableComponent implements OnInit {
  candidates$!: Observable<CandidatesResponse>;
  displayedColumns: string[] = ['name', 'surname', 'seniority', 'years', 'availability'];
  
  private readonly candidatesService = inject(CandidateService);

  ngOnInit(): void {
    this.candidatesService.loadCandidates();

    this.candidates$ = this.candidatesService.candidates$;
  }
}
