package com.sms.controller

import com.sms.dto.stats.DashboardStatsResponse
import com.sms.service.StatsService
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/stats")
@CrossOrigin(origins = ["http://localhost:5173"])
class StatsController(
    private val statsService: StatsService
) {

    @GetMapping("/dashboard")
    fun getDashboardStats(): DashboardStatsResponse =
        statsService.getDashboardStats()
}