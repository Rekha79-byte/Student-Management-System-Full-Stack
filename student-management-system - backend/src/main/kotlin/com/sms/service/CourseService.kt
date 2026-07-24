package com.sms.service

import com.sms.dto.course.CourseRequest
import com.sms.dto.course.CourseResponse

interface CourseService {

    fun getAllCourses(): List<CourseResponse>

    fun getCourseById(id: Long): CourseResponse

    fun createCourse(request: CourseRequest): CourseResponse

    fun updateCourse(id: Long, request: CourseRequest): CourseResponse

    fun deleteCourse(id: Long)

}