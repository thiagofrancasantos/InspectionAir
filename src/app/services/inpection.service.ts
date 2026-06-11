import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IInspections } from '../models/IInspection';

@Injectable({
  providedIn: 'root'
})
export class InpectionService {

  private apiUrl = environment.apiBaseUrl + '/api/Inspection';
  constructor(private http: HttpClient) { }

  getAllInspections(): Observable<IInspections[]> {
    return this.http.get<IInspections[]>(`${this.apiUrl}/get-all-inspection`);
  }

  saveData(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/save-inspection`, data);
  }

}
