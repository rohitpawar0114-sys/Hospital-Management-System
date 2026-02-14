import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PatientClass } from './patient-class';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  constructor(private  httpclient:HttpClient ){  }

      private baseurl="http://localhost:8081/api/Patients"

      getPatientList():Observable<PatientClass[]>{

          return this.httpclient.get<PatientClass[]>(this.baseurl)
          
      } 
      deletePatients(id:number):Observable<object>{
        return this.httpclient.delete(`${this.baseurl}/${id}`);
      }
      createPatient(patient:PatientClass):Observable<PatientClass>{
        return this.httpclient.post<PatientClass>(`${this.baseurl}`,patient);
      }
      getPatientsById(id:number):Observable<PatientClass>{
        return this.httpclient.get<PatientClass>(`${this.baseurl}/${id}`);
      }
      updatePatient(id:number,patients:PatientClass):Observable<object>{
          return this.httpclient.put<PatientClass>(`${this.baseurl}/${id}`,patients);


      }
}
