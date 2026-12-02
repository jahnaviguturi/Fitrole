package com.Fitrole.api.dto;

import java.time.LocalDate;

public record JobRequest(
		String companyName,
	    String jobTitle,
	    String jobDescription,
	    String requiredSkills,
	    String experienceRequired,
	    String location,
	    String jobType,
	    String officialLink,
	    LocalDate applicationDeadline,
	    String applicationStatus,
	    LocalDate appliedDate,
	    String notes,
	    LocalDate followUpDate
	)
{

}
