package com.sms.controller

import com.sms.dto.student.StudentRequest
import com.sms.dto.student.StudentResponse
import com.sms.service.StudentService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = ["http://localhost:5173"])
class StudentController(
    private val studentService: StudentService
) {

    @GetMapping
    fun getAllStudents(): List<StudentResponse> {
        return studentService.getAllStudents()
    }

    @GetMapping("/{id}")
    fun getStudentById(@PathVariable id: Long): StudentResponse {
        return studentService.getStudentById(id)
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    fun createStudent(
        @Valid @RequestBody request: StudentRequest
    ): StudentResponse {
        return studentService.createStudent(request)
    }

    @PutMapping("/{id}")
    fun updateStudent(
        @PathVariable id: Long,
        @Valid @RequestBody request: StudentRequest
    ): StudentResponse {
        return studentService.updateStudent(id, request)
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    fun deleteStudent(@PathVariable id: Long) {
        studentService.deleteStudent(id)
    }
}