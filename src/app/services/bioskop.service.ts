import { Bioskop } from './../models/bioskop';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BIOSKOP_URL } from '../constants';

@Injectable({
  providedIn: 'root'
})
export class BioskopService {
  private readonly API_URL='http://localhost:8082/bioskop/';

  constructor(private httpClient:HttpClient) { }

  public getAllBioskops():Observable<any>{
    return this.httpClient.get(`${BIOSKOP_URL}`);
  }

  public createBioskop(bioskop:Bioskop):Observable<any>{
    return this.httpClient.post(`${BIOSKOP_URL}`, bioskop);
  }

  public updateBioskop(bioskop:Bioskop):Observable<any>{
    return this.httpClient.put(`${BIOSKOP_URL}/${bioskop.id}`, bioskop);
  }

  public deleteBioskop(bioskopId:number):Observable<any>{
    return this.httpClient.delete(`${BIOSKOP_URL}/${bioskopId}`);
  }
}