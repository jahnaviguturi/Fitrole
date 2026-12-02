package com.Fitrole.api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.Fitrole.api.dto.JobRequest;
import com.Fitrole.api.entity.Job;
import com.Fitrole.api.service.JobService;

@RestController
@RequestMapping("/api/jobs")
public class JobController {
	
	private final JobService jobService;

	public JobController(JobService jobService) {
		super();
		this.jobService = jobService;
	}
	
	@PostMapping
	public Job createJob(@RequestBody JobRequest request) {
		return jobService.createJob(request);
	}
	
	@GetMapping
	public List<Job> getAllJobs() {
		return jobService.getAllJobs();
	}
	
	@GetMapping("/{id}")
	public Job getJobById(@PathVariable Long id) {
		return jobService.getJobById(id);
	}
	
	@PutMapping("/{id}")
	public Job updateJob(@PathVariable Long id, @RequestBody JobRequest request) {
		return jobService.updateJob(id, request);
	}
	
	@DeleteMapping("/{id}")
	public String deleteJob(@PathVariable Long id) {
		jobService.deleteJob(id);
		return "Job deleted successfully";
	}
	
	@GetMapping("/search")
	public List<Job> searchJobs(
			@RequestParam(required = false) String company,
			@RequestParam(required = false) String title,
			@RequestParam(required = false) String location,
			@RequestParam(required = false) String jobType,
			@RequestParam(required = false) String experience
		) {
		
		if(company != null && !company.isBlank()) {
			return jobService.searchByCompany(company);
		}
		
		if(title != null && !title.isBlank()) {
			return jobService.searchByTitle(title);
		}
		
		if(location != null && !location.isBlank()) {
			return jobService.filterByLocation(location);
		}
		
		if(jobType != null && !jobType.isBlank()) {
			return jobService.filterByJobType(jobType);
		}
		
		if(experience != null && !experience.isBlank()) {
			return jobService.filterByExperience(experience);
		}
		
		return jobService.getAllJobs();
	}
	
	@PatchMapping("/{id}/status")
	public Job updateApplicationStatus(
			@PathVariable Long id,
			@RequestParam String status
		) {
		
		return jobService.updateApplicationStatus(id, status);
	}
}
