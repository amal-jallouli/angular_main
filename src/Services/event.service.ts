import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evt } from 'src/Models/Evt';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private http: HttpClient) {}

  GetAllEvents():Observable<Evt[]>{
    return this.http.get<Evt[]>('http://localhost:3000/Events')
  }
  addEvent(evt: Evt): Observable<Evt> {
    return this.http.post<Evt>('http://localhost:3000/Events', evt);
  }
  getEventById(id: String): Observable<Evt> {
    return this.http.get<Evt>(`http://localhost:3000/Events/${id}`);
  }
  updateEvent(evt: Evt, id: String): Observable<Evt> {
    return this.http.put<Evt>(`http://localhost:3000/Events/${id}`, evt);
  }
}

