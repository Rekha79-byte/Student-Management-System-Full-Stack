package com.sms.dto.enrollment

data class EnrollmentRequest(

    val studentId: Long,

    val courseId: Long,

    val status: String = "ACTIVE"
)