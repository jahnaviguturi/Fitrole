package com.Fitrole.api.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.Fitrole.api.dto.EligibilityRequest;
import com.Fitrole.api.dto.EligibilityResponse;

@Service
public class EligibilityService {
	
	public EligibilityResponse checkEligibility(EligibilityRequest request) {
		
		List<String> requiredSkills = request.requiredSkills();
		List<String> userSkills = request.userSkills();
		
		List<String> matchedSkills = new ArrayList<>();
		List<String> missingSkills = new ArrayList<>();
		
		for(String skill : requiredSkills) {
			boolean matched = userSkills.stream()
					.anyMatch(userSkill -> userSkill.equalsIgnoreCase(skill.trim()));
			
			if(matched) {
				matchedSkills.add(skill);
			} else {
				missingSkills.add(skill);
			}
		}
		
		int totalRequired = requiredSkills.size();
		int matchedCount = matchedSkills.size();
		
		double percentage = 0;
		
		if(totalRequired > 0) {
			percentage = (matchedCount * 100.0)/totalRequired;
		}
		
		percentage = Math.round(percentage*100.0)/100.0;
		
		return new EligibilityResponse(
				totalRequired,
				matchedCount,
				percentage,
				matchedSkills,
				missingSkills
			);
	}
}
