package com.Fitrole.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Fitrole.api.dto.DashboardStats;
import com.Fitrole.api.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
	
	private final DashboardService dashboardService;

	public DashboardController(DashboardService dashboardService) {
		super();
		this.dashboardService = dashboardService;
	}
	
	@GetMapping("/stats")
	public DashboardStats getDashboardStats() {
		return dashboardService.getDashboardStats();
	}
}
