package com.sms.service

import com.sms.dto.course.CourseRequest
import com.sms.dto.course.CourseResponse
import com.sms.exception.DuplicateResourceException
import com.sms.exception.ResourceNotFoundException
import com.sms.mapper.CourseMapper
import com.sms.repository.CourseRepository
import org.slf4j.LoggerFactory
import org.springframework.stereotype.Service

@Service
class CourseServiceImpl(
    private val courseRepository: CourseRepository
) : CourseService {

    private val logger = LoggerFactory.getLogger(CourseServiceImpl::class.java)

    override fun getAllCourses(): List<CourseResponse> =
        courseRepository.findAll().map(CourseMapper::toResponse)

    override fun getCourseById(id: Long): CourseResponse {

        val course = courseRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Course not found") }

        return CourseMapper.toResponse(course)
    }

    override fun createCourse(request: CourseRequest): CourseResponse {

        if (courseRepository.existsByCourseCode(request.courseCode))
            throw DuplicateResourceException("Course code already exists")

        val saved = courseRepository.save(CourseMapper.toEntity(request))

        logger.info("Course created {}", saved.id)

        return CourseMapper.toResponse(saved)
    }

    override fun updateCourse(id: Long, request: CourseRequest): CourseResponse {

        val course = courseRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Course not found") }

        course.courseCode = request.courseCode
        course.courseName = request.courseName
        course.creditHours = request.creditHours
        course.semester = request.semester

        return CourseMapper.toResponse(courseRepository.save(course))
    }

    override fun deleteCourse(id: Long) {

        val course = courseRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Course not found") }

        courseRepository.delete(course)
    }
}