import { Component } from '@angular/core';
import { PatientClass } from '../patient-class';
import { PatientService } from '../patient-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-docdash',
  standalone: false,
  templateUrl: './docdash.html',
  styleUrl: './docdash.css',
})
export class Docdash {

  constructor(private patientservice :PatientService , private router:Router){}
  patients:PatientClass[]=[];

  ngOnInit():void
  {
    this.getpatients();
  }
  getpatients()
    {
      this.patientservice.getPatientList().subscribe(data=>{
        console.log(data)
        this.patients=data;
      })
    }
  update(id:number)
  {
    this.router.navigate(['update-patient',id])
  }

}
