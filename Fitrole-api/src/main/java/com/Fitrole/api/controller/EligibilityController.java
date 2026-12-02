package com.Fitrole.api.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Fitrole.api.dto.EligibilityRequest;
import com.Fitrole.api.dto.EligibilityResponse;
import com.Fitrole.api.service.EligibilityService;

@RestController
@RequestMapping("/api/eligibility")
public class EligibilityController {
	
	private final EligibilityService eligibilityService;

	public EligibilityController(EligibilityService eligibilityService) {
		super();
		this.eligibilityService = eligibilityService;
	}
	
	@PostMapping("/check")
	public EligibilityResponse checkEligibility(@RequestBody EligibilityRequest request) {
		return eligibilityService.checkEligibility(request);
	}
}
