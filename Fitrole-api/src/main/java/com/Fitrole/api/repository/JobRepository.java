package com.Fitrole.api.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Fitrole.api.entity.Job;

public interface JobRepository extends JpaRepository<Job, Long>
{
	List<Job> findAllByUser_Email(String email);
	
	Optional<Job> findByIdAndUser_Email(Long id, String email);
	
	List<Job> findByUser_EmailAndCompanyNameContainingIgnoreCase(String email, String companyName);
	
	List<Job> findByUser_EmailAndJobTitleContainingIgnoreCase(String email, String jobTitle);
	
	List<Job> findByUser_EmailAndLocationIgnoreCase(String email, String location);
	
	List<Job> findByUser_EmailAndJobTypeIgnoreCase(String email, String jobType);
	
	List<Job> findByUser_EmailAndExperienceRequiredIgnoreCase(String email, String experienceRequired);
	
	
	long countByUser_Email(String email);

    long countByUser_EmailAndApplicationStatus(String email, String applicationStatus);
    
    
    List<Job> findByUser_EmailAndApplicationDeadlineBefore(String email, LocalDate date);

    List<Job> findByUser_EmailAndApplicationDeadlineBetween(String email, LocalDate startDate, LocalDate endDate);

    
    List<Job> findByUser_EmailAndFollowUpDateBefore(String email, LocalDate date);

    List<Job> findByUser_EmailAndFollowUpDateBetween(String email, LocalDate startDate, LocalDate endDate);

} 
