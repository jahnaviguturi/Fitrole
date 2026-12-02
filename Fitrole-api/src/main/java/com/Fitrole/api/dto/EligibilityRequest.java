package com.Fitrole.api.dto;

import java.util.List;

public record EligibilityRequest(
		List<String> requiredSkills,
		List<String> userSkills
	) {

}
