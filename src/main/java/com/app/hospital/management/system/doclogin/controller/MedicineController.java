package com.app.hospital.management.system.doclogin.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.app.hospital.management.system.docloging.entity.Medicine;
import com.app.hospital.management.system.docloginrepository.MedicineRepository;

@RestController
@RequestMapping("/api")
public class MedicineController  {
  
public MedicineRepository medicineRepository;

public MedicineController(MedicineRepository medicineRepository) {
	super();
	this.medicineRepository = medicineRepository;
}
@PostMapping("/medicine")
public Medicine createMedicine(@RequestBody Medicine medicine)	
{
	return medicineRepository.save(medicine);
}
@GetMapping("/medicine")
public List<Medicine> getAllMedicines()
{
	return medicineRepository.findAll();
}

}
