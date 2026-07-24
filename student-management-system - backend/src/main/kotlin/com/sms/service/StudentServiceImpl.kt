package com.sms.service

import com.sms.dto.student.StudentRequest
import com.sms.dto.student.StudentResponse
import com.sms.entity.Student
import com.sms.exception.DuplicateResourceException
import com.sms.exception.ResourceNotFoundException
import com.sms.mapper.StudentMapper
import com.sms.repository.StudentRepository
import org.slf4j.LoggerFactory
import org.springframework.stereotype.Service

@Service
class StudentServiceImpl(
    private val studentRepository: StudentRepository
) : StudentService {

    private val logger = LoggerFactory.getLogger(StudentServiceImpl::class.java)

    override fun getAllStudents(): List<StudentResponse> {

        logger.info("Fetching all students")

        return studentRepository.findAll()
            .map(StudentMapper::toResponse)
    }

    override fun getStudentById(id: Long): StudentResponse {

        val student = studentRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("Student not found with id $id")
            }

        return StudentMapper.toResponse(student)
    }

    override fun createStudent(request: StudentRequest): StudentResponse {

        if (studentRepository.existsByEmail(request.email)) {
            throw DuplicateResourceException("Email already exists")
        }

        val student = StudentMapper.toEntity(request)

        val saved = studentRepository.save(student)

        logger.info("Student created with id {}", saved.id)

        return StudentMapper.toResponse(saved)
    }

    override fun updateStudent(id: Long, request: StudentRequest): StudentResponse {

        val student = studentRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("Student not found")
            }

        student.studentCode = request.studentCode
        student.firstName = request.firstName
        student.lastName = request.lastName
        student.email = request.email
        student.phone = request.phone
        student.address = request.address
        student.gender = request.gender

        val updated = studentRepository.save(student)

        logger.info("Student updated {}", updated.id)

        return StudentMapper.toResponse(updated)
    }

    override fun deleteStudent(id: Long) {

        val student = studentRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("Student not found")
            }

        studentRepository.delete(student)

        logger.info("Student deleted {}", id)
    }
}