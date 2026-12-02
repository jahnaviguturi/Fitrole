package com.Fitrole.api.service;

import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.Fitrole.api.dto.LoginRequest;
import com.Fitrole.api.dto.LoginResponse;
import com.Fitrole.api.entity.User;
import com.Fitrole.api.repository.UserRepository;
import com.Fitrole.api.security.JwtService;

@Service
public class LoginService {
	
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtService jwtService;
	
	public LoginService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtService = jwtService;
	}
	
	public LoginResponse login(LoginRequest request) {
		
		String email = request.email()
				.trim()
				.toLowerCase(Locale.ROOT);
		
		User user = userRepository.findByEmailIgnoreCase(email)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
		
		if(!passwordEncoder.matches(
				request.password(), user.getPasswordHash())) {
			
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
		}
		
		String token = jwtService.generateTokens(user.getEmail());
		
		return new LoginResponse(
				token,
				"Bearer",
				jwtService.getExpirationMs()/1000
			);	
		
	}
	
}
