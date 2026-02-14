import { Component } from '@angular/core';
import { PatientClass } from '../patient-class';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../patient-service';

@Component({
  selector: 'app-update-patient',
  standalone: false,
  templateUrl: './update-patient.html',
  styleUrl: './update-patient.css',
})
export class UpdatePatient {

  id:number=0;
  constructor(private route:ActivatedRoute , 
    private patientService :PatientService,
    private router: Router,
  ){}
  patient:PatientClass=new PatientClass();

  ngOnInit():void{
    this.id=this.route.snapshot.params['id'];
    this.patientService.getPatientsById(this.id).subscribe(data=>{
      this.patient=data;
      
    })
  }

  onSubmit()
{
  this.patientService.updatePatient( this.id,this.patient).subscribe(data=>{
    console.log(data);
    this.gotoDocDash();
  })  
}
gotoDocDash()
{
  this.router.navigate(['docdash'])
}
}
