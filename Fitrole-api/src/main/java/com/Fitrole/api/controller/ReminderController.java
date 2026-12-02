package com.Fitrole.api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Fitrole.api.entity.Job;
import com.Fitrole.api.service.JobService;

@RestController
@RequestMapping("/api/reminders")
public class ReminderController {
	
	private final JobService jobService;

	public ReminderController(JobService jobService) {
		super();
		this.jobService = jobService;
	}
	
	@GetMapping("/overdue-deadlines")
	public List<Job> getOverdueDeadlines() {
		return jobService.getOverdueDeadLines();
	}
	
	@GetMapping("/upcoming-deadlines")
	public List<Job> getUpcomingDeadlines() {
		return jobService.getUpcomingDeadlines();
	}
	
	@GetMapping("/overdue-followups")
	public List<Job> getOverdueFollowUps() {
		return jobService.getOverdueFollowUps();
	}
	
	@GetMapping("/upcoming-followups") 
	public List<Job> getUpcomingFollowUps() {
		return jobService.getUpcomingFollowsUps();
	}
}
