package com.sms.service

import com.sms.dto.enrollment.EnrollmentRequest
import com.sms.dto.enrollment.EnrollmentResponse

interface EnrollmentService {

    fun getAllEnrollments(): List<EnrollmentResponse>

    fun getEnrollmentById(id: Long): EnrollmentResponse

    fun enrollStudent(request: EnrollmentRequest): EnrollmentResponse

    fun updateEnrollment(id: Long, request: EnrollmentRequest): EnrollmentResponse

    fun deleteEnrollment(id: Long)
}