import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:4000/api/stats';

  overview(betriebId: number, from: string, to: string) {
    const url = `${this.baseUrl}/overview?betriebId=${betriebId}&from=${from}&to=${to}`;
    return this.http.get<{ weekdays: any[]; buckets: any[] }>(url);
  }
}
