package com.sms.dto.enrollment

import java.time.LocalDate

data class EnrollmentResponse(

    val id: Long,

    val studentName: String,

    val courseName: String,

    val enrollmentDate: LocalDate,

    val status: String
)