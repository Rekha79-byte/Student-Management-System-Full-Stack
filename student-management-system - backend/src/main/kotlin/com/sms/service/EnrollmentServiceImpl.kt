package com.sms.service

import com.sms.dto.enrollment.EnrollmentRequest
import com.sms.dto.enrollment.EnrollmentResponse
import com.sms.entity.Enrollment
import com.sms.exception.ResourceNotFoundException
import com.sms.mapper.EnrollmentMapper
import com.sms.repository.CourseRepository
import com.sms.repository.EnrollmentRepository
import com.sms.repository.StudentRepository
import org.slf4j.LoggerFactory
import org.springframework.stereotype.Service

@Service
class EnrollmentServiceImpl(
    private val enrollmentRepository: EnrollmentRepository,
    private val studentRepository: StudentRepository,
    private val courseRepository: CourseRepository
) : EnrollmentService {

    private val logger = LoggerFactory.getLogger(EnrollmentServiceImpl::class.java)

    override fun getAllEnrollments(): List<EnrollmentResponse> {
        return enrollmentRepository.findAll()
            .map(EnrollmentMapper::toResponse)
    }

    override fun getEnrollmentById(id: Long): EnrollmentResponse {

        val enrollment = enrollmentRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("Enrollment not found")
            }

        return EnrollmentMapper.toResponse(enrollment)
    }

    override fun enrollStudent(request: EnrollmentRequest): EnrollmentResponse {

        val student = studentRepository.findById(request.studentId)
            .orElseThrow {
                ResourceNotFoundException("Student not found")
            }

        val course = courseRepository.findById(request.courseId)
            .orElseThrow {
                ResourceNotFoundException("Course not found")
            }

        val enrollment = Enrollment(
            student = student,
            course = course,
            status = request.status
        )

        val saved = enrollmentRepository.save(enrollment)

        logger.info("Enrollment created with id {}", saved.id)

        return EnrollmentMapper.toResponse(saved)
    }

    override fun updateEnrollment(
        id: Long,
        request: EnrollmentRequest
    ): EnrollmentResponse {

        val enrollment = enrollmentRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("Enrollment not found")
            }

        enrollment.student = studentRepository.findById(request.studentId)
            .orElseThrow {
                ResourceNotFoundException("Student not found")
            }

        enrollment.course = courseRepository.findById(request.courseId)
            .orElseThrow {
                ResourceNotFoundException("Course not found")
            }

        enrollment.status = request.status

        return EnrollmentMapper.toResponse(
            enrollmentRepository.save(enrollment)
        )
    }

    override fun deleteEnrollment(id: Long) {

        val enrollment = enrollmentRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("Enrollment not found")
            }

        enrollmentRepository.delete(enrollment)

        logger.info("Enrollment deleted {}", id)
    }
}