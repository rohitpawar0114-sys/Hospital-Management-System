import { Component } from '@angular/core';

import { PatientService } from '../patient-service';
import { PatientClass } from '../patient-class';

@Component({
  selector: 'app-admindash',
  standalone: false,
  templateUrl: './admindash.html',
  styleUrl: './admindash.css',
})
export class Admindash {
      //patients:PatientClass[]=[];
      patients: PatientClass[] = [];      // jo table me dikhega
      allPatients: any[] = [];   // original backup

      constructor(private patientservice :PatientService){
        console.log("Admindash component loaded");
      }
      
      ngOnInit():void{
        console.log("ngOnInit called");
        this.getPatient();
      }
      isLoading = true;
  getPatient() {
  this.patientservice.getPatientList().subscribe((res: any[]) => {
    console.log("Full API response:", res);
    console.log("Is Array:", Array.isArray(res));
    console.log("Length:", res.length);

    
      this.allPatients = res;   // safe copy
    this.patients = res;   // ✅ direct assign
    this.isLoading = false;

  });
}
delete(id:number)
{
  this.patientservice.deletePatients(id).subscribe(data =>{
    console.log(data);
    this.getPatient();
  })

}
}


