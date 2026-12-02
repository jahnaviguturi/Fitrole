package com.Fitrole.api.dto;

public record LoginResponse(
		String token,
		String tokenType,
		long expiresIn
) {

}
