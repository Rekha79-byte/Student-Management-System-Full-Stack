package com.sms.service

import com.sms.dto.student.StudentRequest
import com.sms.dto.student.StudentResponse

interface StudentService {

    fun getAllStudents(): List<StudentResponse>

    fun getStudentById(id: Long): StudentResponse

    fun createStudent(request: StudentRequest): StudentResponse

    fun updateStudent(id: Long, request: StudentRequest): StudentResponse

    fun deleteStudent(id: Long)
}