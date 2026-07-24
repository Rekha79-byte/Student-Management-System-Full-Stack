package com.sms.mapper

import com.sms.dto.student.StudentRequest
import com.sms.dto.student.StudentResponse
import com.sms.entity.Student

object StudentMapper {

    fun toEntity(request: StudentRequest): Student {

        return Student(
            studentCode = request.studentCode,
            firstName = request.firstName,
            lastName = request.lastName,
            email = request.email,
            phone = request.phone,
            address = request.address,
            gender = request.gender
        )
    }

    fun toResponse(student: Student): StudentResponse {

        return StudentResponse(
            id = student.id,
            studentCode = student.studentCode,
            firstName = student.firstName,
            lastName = student.lastName,
            email = student.email,
            phone = student.phone,
            address = student.address,
            gender = student.gender
        )
    }
}