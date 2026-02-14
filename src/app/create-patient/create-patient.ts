import { Component } from '@angular/core';
import { PatientClass } from '../patient-class';
import { PatientService } from '../patient-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-patient',
  standalone: false,
  templateUrl: './create-patient.html',
  styleUrl: './create-patient.css',
})
export class CreatePatient {
 
  patient:PatientClass =new PatientClass();
  constructor (private patientservice:PatientService , private router:Router){

  }
  savePatient(){
    this.patientservice.createPatient(this.patient).subscribe(data=>{
      console.log(data);
      this.gotoPatientList();
    })
  }
  onSubmit(){
   this.savePatient(); 

  }
  gotoPatientList(){
    this.router.navigate(['/docdash'])
  }
}
