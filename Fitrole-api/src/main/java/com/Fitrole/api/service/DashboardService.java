package com.Fitrole.api.service;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.Fitrole.api.dto.DashboardStats;
import com.Fitrole.api.repository.JobRepository;

@Service
public class DashboardService {
	
	private final JobRepository jobRepository;

	public DashboardService(JobRepository jobRepository) {
		this.jobRepository = jobRepository;
	}
	
	public DashboardStats getDashboardStats() {
		
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		
		long totalJobs = jobRepository.countByUser_Email(email);
		
		long saved = jobRepository.countByUser_EmailAndApplicationStatus(email, "SAVED");
        long applied = jobRepository.countByUser_EmailAndApplicationStatus(email, "APPLIED");
        long assessments = jobRepository.countByUser_EmailAndApplicationStatus(email, "ASSESSMENT");
        long interviews = jobRepository.countByUser_EmailAndApplicationStatus(email, "INTERVIEW");
        long selected = jobRepository.countByUser_EmailAndApplicationStatus(email, "SELECTED");
        long rejected = jobRepository.countByUser_EmailAndApplicationStatus(email, "REJECTED");
        
        long totalApplications = totalJobs - saved;
        
        double successRate = 0;
        
        if(totalApplications > 0) {
        		successRate = (selected * 100.0)/totalApplications;
        }
        
        return new DashboardStats(
        			totalJobs,
        			saved,
        			applied,
        			assessments,
        			interviews,
        			selected,
        			rejected,
        			Math.round(successRate * 100.0)/100.0
        		);
	}
}
