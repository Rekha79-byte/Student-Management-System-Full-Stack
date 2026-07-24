package com.sms.repository

import com.sms.entity.Course
import org.springframework.data.jpa.repository.JpaRepository

interface CourseRepository : JpaRepository<Course, Long> {

    fun existsByCourseCode(courseCode: String): Boolean

}