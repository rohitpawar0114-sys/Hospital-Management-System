import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AppointmentClass } from './appointment-class';



@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  
      constructor( private httpClient:HttpClient){}

      private baseurl="http://localhost:8081/api/appointments";

      getAllAppointment():Observable<AppointmentClass[]>{
        return this.httpClient.get<AppointmentClass[]>(`${this.baseurl}`);
      }
      createAppointment(appointment:AppointmentClass):Observable<AppointmentClass>{
        return this.httpClient.post<AppointmentClass>(`${this.baseurl}`,appointment);
      }

      deleteAppointment(id:number):Observable<object>
      {
          return this.httpClient.delete(`${this.baseurl}/${id}`);
      }
}
