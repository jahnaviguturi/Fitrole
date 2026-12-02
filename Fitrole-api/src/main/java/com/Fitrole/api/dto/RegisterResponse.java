package com.Fitrole.api.dto;

public record RegisterResponse(
		Long id, 
		String fullName, 
		String email, 
		String message
) {
	
}
