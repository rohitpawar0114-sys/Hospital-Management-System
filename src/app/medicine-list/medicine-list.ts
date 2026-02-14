import { Component } from '@angular/core';
import { MedicineService } from '../medicine-service';
import { Medicine } from '../medicine';

@Component({
  selector: 'app-medicine-list',
  standalone: false,
  templateUrl: './medicine-list.html',
  styleUrl: './medicine-list.css',
})
export class MedicineList {
  medicines:Medicine[]=[];
  constructor(private medicineservice:MedicineService){
  }
  ngOnInit():void{
    this.getMedicine();
  }

  getMedicine()
  {
    this.medicineservice.getMedicine().subscribe(data=>{
      console.log(data);
        this.medicines=data;
    })
  }
}
