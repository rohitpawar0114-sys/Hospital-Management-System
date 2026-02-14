import { Component, OnInit } from '@angular/core';
import { PatientService } from '../patient-service';
import { PatientClass } from '../patient-class';

@Component({
  selector: 'app-admindash',
  standalone: false,
  templateUrl: './admindash.html',
  styleUrl: './admindash.css',
})
export class Admindash {
      
  patients:PatientClass[]=[];
    constructor(private patientService:PatientService){}
    
    
    ngOnInit():void{
        this.getpatient();
    }

    getpatient(){
      this.patientService.getPatientList().subscribe((data:PatientClass[]) =>{
        this.patients=data;
        console.log("Data received:", this.patients);
      })
    }
    delete(id:number)
{
  this.patientService.deletePatients(id).subscribe(data =>{
    console.log(data);
    this.getpatient();
  })

}
}
