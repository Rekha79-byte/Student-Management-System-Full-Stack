package com.sms.mapper

import com.sms.dto.course.CourseRequest
import com.sms.dto.course.CourseResponse
import com.sms.entity.Course

object CourseMapper {

    fun toEntity(request: CourseRequest): Course {
        return Course(
            courseCode = request.courseCode,
            courseName = request.courseName,
            creditHours = request.creditHours,
            semester = request.semester
        )
    }

    fun toResponse(course: Course): CourseResponse {
        return CourseResponse(
            id = course.id,
            courseCode = course.courseCode,
            courseName = course.courseName,
            creditHours = course.creditHours,
            semester = course.semester
        )
    }
}