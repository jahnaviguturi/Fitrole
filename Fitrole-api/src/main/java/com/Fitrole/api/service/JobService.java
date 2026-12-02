package com.Fitrole.api.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.Fitrole.api.dto.JobRequest;
import com.Fitrole.api.entity.Job;
import com.Fitrole.api.entity.User;
import com.Fitrole.api.repository.JobRepository;
import com.Fitrole.api.repository.UserRepository;

@Service
public class JobService {
	
	private final JobRepository jobRepository;
	private final UserRepository userRepository;

	public JobService(JobRepository jobRepository, UserRepository userRepository) {
		this.jobRepository = jobRepository;
		this.userRepository = userRepository;
	}
	
	private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }
	
	private User getCurrentUser() {
        String email = getCurrentUserEmail();

        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));
    }
	
	
	private Job getOwnedJob(Long id) {
        return jobRepository.findByIdAndUser_Email(id, getCurrentUserEmail())
                		.orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));
    }
	
	
	public Job createJob(JobRequest request) {
		Job job = new Job();

        job.setCompanyName(request.companyName());
        job.setJobTitle(request.jobTitle());
        job.setJobDescription(request.jobDescription());
        job.setRequiredSkills(request.requiredSkills());
        job.setExperienceRequired(request.experienceRequired());
        job.setLocation(request.location());
        job.setJobType(request.jobType());
        job.setOfficialLink(request.officialLink());
        job.setApplicationDeadline(request.applicationDeadline());
        
        job.setApplicationStatus(request.applicationStatus() == null
                || request.applicationStatus().isBlank()
                ? "SAVED"
                : request.applicationStatus().toUpperCase().trim()
        );

        job.setAppliedDate(request.appliedDate());
        job.setNotes(request.notes());
        job.setFollowUpDate(request.followUpDate());

        job.setUser(getCurrentUser());

        return jobRepository.save(job);
	}
	
	public List<Job> getAllJobs() {
        return jobRepository.findAllByUser_Email(getCurrentUserEmail());
    }

    public Job getJobById(Long id) {
        return getOwnedJob(id);
    }
    
    public Job updateJob(Long id, JobRequest request) {
        Job job = getOwnedJob(id);

        job.setCompanyName(request.companyName());
        job.setJobTitle(request.jobTitle());
        job.setJobDescription(request.jobDescription());
        job.setRequiredSkills(request.requiredSkills());
        job.setExperienceRequired(request.experienceRequired());
        job.setLocation(request.location());
        job.setJobType(request.jobType());
        job.setOfficialLink(request.officialLink());

        if (request.applicationDeadline() != null) {
            job.setApplicationDeadline(request.applicationDeadline());
        }

        if (request.applicationStatus() != null
                && !request.applicationStatus().isBlank()) {
            job.setApplicationStatus(
                    request.applicationStatus().toUpperCase().trim());
        }

        if (request.appliedDate() != null) {
            job.setAppliedDate(request.appliedDate());
        }

        if (request.notes() != null) {
            job.setNotes(request.notes());
        }

        if (request.followUpDate() != null) {
            job.setFollowUpDate(request.followUpDate());
        }

        return jobRepository.save(job);
    }
    
    public void deleteJob(Long id) {
        Job job = getOwnedJob(id);
        jobRepository.delete(job);
    }

    public List<Job> searchByCompany(String company) {
        return jobRepository.findByUser_EmailAndCompanyNameContainingIgnoreCase(
                getCurrentUserEmail(), company);
    }

    public List<Job> searchByTitle(String title) {
        return jobRepository.findByUser_EmailAndJobTitleContainingIgnoreCase(
                getCurrentUserEmail(), title);
    }
    
    public List<Job> filterByLocation(String location) {
        return jobRepository.findByUser_EmailAndLocationIgnoreCase(
                getCurrentUserEmail(), location);
    }

    public List<Job> filterByJobType(String jobType) {
        return jobRepository.findByUser_EmailAndJobTypeIgnoreCase(
                getCurrentUserEmail(), jobType);
    }

    public List<Job> filterByExperience(String experience) {
        return jobRepository.findByUser_EmailAndExperienceRequiredIgnoreCase(
                getCurrentUserEmail(), experience);
    }
    
    public Job updateApplicationStatus(Long id, String status) {
        Job job = getOwnedJob(id);

        List<String> validStatuses = List.of(
                "SAVED", "APPLIED", "ASSESSMENT",
                "INTERVIEW", "SELECTED", "REJECTED");

        String updatedStatus = status.toUpperCase().trim();

        if (!validStatuses.contains(updatedStatus)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid application status");
        }
	
        job.setApplicationStatus(updatedStatus);
        return jobRepository.save(job);
    }
    
    
    public List<Job> getOverdueDeadLines() {
        return jobRepository.findByUser_EmailAndApplicationDeadlineBefore(
                getCurrentUserEmail(), LocalDate.now());
    }

    public List<Job> getUpcomingDeadlines() {
        LocalDate today = LocalDate.now();
        LocalDate nextWeek = today.plusDays(7);

        return jobRepository.findByUser_EmailAndApplicationDeadlineBetween(
                getCurrentUserEmail(), today, nextWeek);
    }
    
    
    public List<Job> getOverdueFollowUps() {
        return jobRepository.findByUser_EmailAndFollowUpDateBefore(
                getCurrentUserEmail(), LocalDate.now());
    }

    public List<Job> getUpcomingFollowsUps() {
        LocalDate today = LocalDate.now();
        LocalDate nextWeek = today.plusDays(7);

        return jobRepository.findByUser_EmailAndFollowUpDateBetween(
                getCurrentUserEmail(), today, nextWeek);
    }
}
