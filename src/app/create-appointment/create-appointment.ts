import { Component } from '@angular/core';

import { AppointmentClass } from '../appointment-class';
import { AppointmentService } from '../appointment-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-appointment',
  standalone: false,
  templateUrl: './create-appointment.html',
  styleUrl: './create-appointment.css',
})
export class CreateAppointment {

  appointment:AppointmentClass=new AppointmentClass();
  constructor(private appointmentservice:AppointmentService , private router:Router){}
    saveAppointment(){
      this.appointmentservice.createAppointment(this.appointment).subscribe(data=>{
        console.log(data);
        this.goToAppointment();
      })
    }
   onSubmit(){
      alert('Button works!');
      console.log(this.appointment);
    this.saveAppointment();
   }
   goToAppointment(){
    this.router.navigate(['/appointmentlist'])
   }
 
}
