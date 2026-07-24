package com.sms.service

import com.sms.dto.stats.DashboardStatsResponse

interface StatsService {
    fun getDashboardStats(): DashboardStatsResponse
}