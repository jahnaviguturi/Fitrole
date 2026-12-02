package com.Fitrole.api.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.Fitrole.api.dto.LoginRequest;
import com.Fitrole.api.dto.LoginResponse;
import com.Fitrole.api.service.LoginService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class LoginController {
	
	private final LoginService loginService;

	public LoginController(LoginService loginService) {
		this.loginService = loginService;
	}
	
	
	@PostMapping("/login")
	@ResponseStatus(HttpStatus.OK)
	public LoginResponse login(
			@Valid @RequestBody LoginRequest request) {
		
		return loginService.login(request);
	}
	
	@GetMapping("/me")
	public Map<String, String> me() {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		
		return Map.of(
				"email", authentication.getName(),
				"message", "You are authenticated"
			);
	}
}
