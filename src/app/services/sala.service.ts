import { SALA_BY_BIOSKOP_URL, SALA_URL } from './../constants';
import { Sala } from './../models/sala';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SalaService {

  constructor(private httpClient:HttpClient) { }
  public getAllSalas():Observable<any>{
    return this.httpClient.get(`${SALA_URL}`);
  }

  public addSala(sala:Sala):Observable<any> {
    return this.httpClient.post(`${SALA_URL}`, sala);
  }

  public updateSala(sala:Sala):Observable<any> {
    return this.httpClient.put(`${SALA_URL}/${sala.id}`, sala);
  }

  public deleteSala(salaId:number):Observable<any> {
    return this.httpClient.delete(`${SALA_URL}/${salaId}`);
  }
  
  public getSalaByBioskop(bioskopId:number):Observable<any>{
    return this.httpClient.get(`${SALA_BY_BIOSKOP_URL}/${bioskopId}`)
  }
}
