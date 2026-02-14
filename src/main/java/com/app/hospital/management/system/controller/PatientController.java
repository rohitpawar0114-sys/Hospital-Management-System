package com.app.hospital.management.system.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.management.AttributeNotFoundException;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import org.springframework.web.bind.annotation.RestController;

import com.app.hospital.management.system.entity.Patient;
import com.app.hospital.management.system.repository.PatientRepository;


@RestController
@RequestMapping("/api")
public class PatientController {
		
	private PatientRepository patientRepository;

	public PatientController(PatientRepository patientRepository) {
		super();
		this.patientRepository = patientRepository;
	}
	@PostMapping("/Patients")
	public Patient createPatient(@RequestBody Patient patient)
	{
		return patientRepository.save(patient);
	}
	@GetMapping("/Patients")
	public List<Patient> getAllPatient()
	{
		return patientRepository.findAll();
	}
	@GetMapping("Patients/{id}")
	public ResponseEntity<Patient>getPatientById(@PathVariable long id) throws AttributeNotFoundException
	{
		Patient patient = patientRepository.findById(id).orElseThrow(()-> new AttributeNotFoundException("patient not with id"+id) );
		return ResponseEntity.ok(patient);
	}
	
	@DeleteMapping("/Patients/{id}")
	public ResponseEntity<Map<String, Boolean>>deletePatients(@PathVariable Long id) throws AttributeNotFoundException
	{
		Patient patient=patientRepository.findById(id).orElseThrow(()->new AttributeNotFoundException("Patient not found"+id));
		patientRepository.delete(patient);
		Map<String, Boolean> response =new HashMap<String, Boolean>();
		response.put("Deleted", true);
		return ResponseEntity.ok(response);
	}
	@PutMapping("/Patients/{id}")
	public ResponseEntity<Patient>updatePatientById(@PathVariable  Long id,@RequestBody Patient patient) throws AttributeNotFoundException
	{
		Patient patient1=patientRepository.findById(id).orElseThrow(()->new AttributeNotFoundException("Patient not found with id:"+id));
		patient1.setAge(patient.getAge());
		patient1.setName(patient.getName());
		patient1.setBlood(patient.getBlood());
		patient1.setFees(patient.getFees());
		patient1.setPrescription(patient.getPrescription());
		patient1.setUrgency(patient.getUrgency());
		patient1.setDose(patient.getDose());
		
		Patient savePatient=patientRepository.save(patient);
		return ResponseEntity.ok(savePatient);
	}

}
