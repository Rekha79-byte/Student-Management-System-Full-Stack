package com.sms.service

import com.sms.dto.stats.DashboardStatsResponse
import com.sms.repository.CourseRepository
import com.sms.repository.EnrollmentRepository
import com.sms.repository.StudentRepository
import org.springframework.stereotype.Service

@Service
class StatsServiceImpl(
    private val studentRepository: StudentRepository,
    private val courseRepository: CourseRepository,
    private val enrollmentRepository: EnrollmentRepository
) : StatsService {

    override fun getDashboardStats(): DashboardStatsResponse {
        return DashboardStatsResponse(
            totalStudents = studentRepository.count(),
            totalCourses = courseRepository.count(),
            totalEnrollments = enrollmentRepository.count()
        )
    }
}