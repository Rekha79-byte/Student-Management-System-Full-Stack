package com.sms.dto.stats

data class DashboardStatsResponse(
    val totalStudents: Long,
    val totalCourses: Long,
    val totalEnrollments: Long
)