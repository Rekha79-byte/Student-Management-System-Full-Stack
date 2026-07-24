package com.sms.controller

import com.sms.dto.enrollment.EnrollmentRequest
import com.sms.dto.enrollment.EnrollmentResponse
import com.sms.service.EnrollmentService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin(origins = ["http://localhost:5173"])
class EnrollmentController(
    private val enrollmentService: EnrollmentService
) {

    @GetMapping
    fun getAllEnrollments(): List<EnrollmentResponse> =
        enrollmentService.getAllEnrollments()

    @GetMapping("/{id}")
    fun getEnrollmentById(@PathVariable id: Long): EnrollmentResponse =
        enrollmentService.getEnrollmentById(id)

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    fun enrollStudent(
        @Valid @RequestBody request: EnrollmentRequest
    ): EnrollmentResponse =
        enrollmentService.enrollStudent(request)

    @PutMapping("/{id}")
    fun updateEnrollment(
        @PathVariable id: Long,
        @Valid @RequestBody request: EnrollmentRequest
    ): EnrollmentResponse =
        enrollmentService.updateEnrollment(id, request)

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    fun deleteEnrollment(@PathVariable id: Long) =
        enrollmentService.deleteEnrollment(id)
}