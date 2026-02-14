import { Component } from '@angular/core';
import { AppointmentService } from '../appointment-service';
import { AppointmentClass } from '../appointment-class';

@Component({
  selector: 'app-appointment',
  standalone: false,
  templateUrl: './appointment.html',
  styleUrl: './appointment.css',
})
export class Appointment {

       appointments:any[] =[];
       allappointments:any[]=[];
      constructor(private appointservice:AppointmentService){}
      ngOnInit():void{
        
            this.getAppointment();
      }
      isLoading = true;
      getAppointment(){

        this.appointservice.getAllAppointment().subscribe((res: any[])=>{
          console.log("Full API response:", res);
          console.log("Is Array:", Array.isArray(res));
          console.log("Length:", res.length);
            this.appointments=res;
            this.allappointments=res;
            this.isLoading = false;            

        })
      }
      delete(id:number){
        this.appointservice.deleteAppointment(id).subscribe(data =>{
          console.log(data);
          this.getAppointment();// this line redirect the page to the getAppointment 
        })
      }
}
