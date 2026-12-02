package com.Fitrole.api.dto;

public record DashboardStats(
		long totalJobs,
		long saved,
	    long applied,
	    long assessments,
	    long interviews,
	    long selected,
	    long rejected,
	    double successRate
	) {

}
