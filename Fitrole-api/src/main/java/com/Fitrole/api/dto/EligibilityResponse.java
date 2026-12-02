package com.Fitrole.api.dto;

import java.util.List;

public record EligibilityResponse(
		int totalRequiredSkills,
		int matchedSkills,
		double matchPercentage,
		List<String> matchedSkillNames,
		List<String> missingSkills
	) {

}
