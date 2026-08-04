import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CoinCalculationResult } from '../models/coin-calculation-result.model';

@Injectable({ providedIn: 'root' })
export class CoinApiService {
  private readonly apiUrl = 'http://localhost:5063/api/coin-calculations';

  constructor(private readonly http: HttpClient) {}

  calculate(amount: number): Observable<CoinCalculationResult> {
    return this.http.post<CoinCalculationResult>(this.apiUrl, { amount });
  }
}