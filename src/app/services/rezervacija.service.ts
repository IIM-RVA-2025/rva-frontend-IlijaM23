import { Rezervacija } from './../models/rezervacija';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { REZERVACIJA_URL } from '../constants';

@Injectable({
  providedIn: 'root'
})
export class RezervacijaService {

  constructor(private httpClient:HttpClient) { }

  public getAllRezervacijas():Observable<any>{
    return this.httpClient.get(`${REZERVACIJA_URL}`);
  }

  public addRezervacija(rezervacija:Rezervacija):Observable<any> {
    return this.httpClient.post(`${REZERVACIJA_URL}`, rezervacija);
  }

  public updateRezervacija(rezervacija:Rezervacija):Observable<any> {
    return this.httpClient.put(`${REZERVACIJA_URL}/${rezervacija.id}`, rezervacija);
  }

  public deleteRezervacija(rezervacijaId:number):Observable<any> {
    return this.httpClient.delete(`${REZERVACIJA_URL}/${rezervacijaId}`);
  }
}

