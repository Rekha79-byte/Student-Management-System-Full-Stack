package com.sms.mapper

import com.sms.dto.enrollment.EnrollmentResponse
import com.sms.entity.Enrollment

object EnrollmentMapper {

    fun toResponse(enrollment: Enrollment): EnrollmentResponse {

        return EnrollmentResponse(
            id = enrollment.id,
            studentName = "${enrollment.student?.firstName} ${enrollment.student?.lastName}",
            courseName = enrollment.course?.courseName ?: "",
            enrollmentDate = enrollment.enrollmentDate,
            status = enrollment.status
        )
    }
}