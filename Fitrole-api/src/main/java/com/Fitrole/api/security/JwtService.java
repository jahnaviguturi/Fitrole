package com.Fitrole.api.security;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {
	
	private final SecretKey signingKey;
	private final long expirationMs;
	
	public JwtService(
			@Value("${FITROLE_JWT_SECRET}") String secret,
			@Value("${FITROLE_JWT_EXPIRATION_MS:3600000}") long expirationMs
		) {
		
			byte[] keyBytes = Decoders.BASE64.decode(secret);
			
			if(keyBytes.length < 32) {
				throw new IllegalArgumentException("JWT secret must contain at least 32 bytes");
			}
			
			this.signingKey = Keys.hmacShaKeyFor(keyBytes);
			this.expirationMs = expirationMs;
	}
	
	public String generateTokens(String email) {
		Date now = new Date();
		Date expiry = new Date(now.getTime() + expirationMs);
		
		return Jwts.builder()
				.subject(email)
				.issuedAt(now)
				.expiration(expiry)
				.signWith(signingKey)
				.compact();
	}
	
	public String extractEmail(String token) {
		return getClaims(token).getSubject();
	}
	
	public boolean isTokenValid(String token) {
		try {
			Claims claims = getClaims(token);
			
			return claims.getSubject() != null 
					&& claims.getExpiration() != null
					&& claims.getExpiration().after(new Date());
			
		} catch (Exception e) {
			return false;
		}
	}
	
	public long getExpirationMs() {
		return expirationMs;
	}
	
	private Claims getClaims(String token) {
		return Jwts.parser()
				.verifyWith(signingKey)
				.build()
				.parseSignedClaims(token)
				.getPayload();
	}
	
}
