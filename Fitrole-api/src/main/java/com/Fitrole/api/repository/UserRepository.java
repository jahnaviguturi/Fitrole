package com.Fitrole.api.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Fitrole.api.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
	
	boolean existsByEmailIgnoreCase(String email);
	
	
	Optional<User> findByEmailIgnoreCase(String email);
}
