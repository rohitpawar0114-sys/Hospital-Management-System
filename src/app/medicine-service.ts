import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Medicine } from './medicine';

@Injectable({
  providedIn: 'root',
})
export class MedicineService {
    
    constructor(private httpclient:HttpClient) {  }
    private baseurl="http://localhost:8081/api/medicine"

    getMedicine():Observable<Medicine[]> {
      
      return this.httpclient.get<Medicine[]>(`${this.baseurl}`);
    }
    createMedicine(medicine:Medicine):Observable<Medicine>{
      return this.httpclient.post<Medicine>(`${this.baseurl}`,medicine);      
    }
    
}
