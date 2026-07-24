package com.sms.controller

import com.sms.dto.course.CourseRequest
import com.sms.dto.course.CourseResponse
import com.sms.service.CourseService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = ["http://localhost:5173"])
class CourseController(
    private val courseService: CourseService
) {

    @GetMapping
    fun getAllCourses(): List<CourseResponse> =
        courseService.getAllCourses()

    @GetMapping("/{id}")
    fun getCourseById(@PathVariable id: Long): CourseResponse =
        courseService.getCourseById(id)

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    fun createCourse(@Valid @RequestBody request: CourseRequest): CourseResponse =
        courseService.createCourse(request)

    @PutMapping("/{id}")
    fun updateCourse(
        @PathVariable id: Long,
        @Valid @RequestBody request: CourseRequest
    ): CourseResponse =
        courseService.updateCourse(id, request)

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    fun deleteCourse(@PathVariable id: Long) =
        courseService.deleteCourse(id)
}