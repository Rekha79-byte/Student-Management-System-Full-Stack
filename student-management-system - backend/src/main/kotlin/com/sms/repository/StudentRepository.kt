package com.sms.repository

import com.sms.entity.Student
import org.springframework.data.jpa.repository.JpaRepository

interface StudentRepository : JpaRepository<Student, Long> {

    fun existsByEmail(email: String): Boolean

    fun findByStudentCode(studentCode: String): Student?

}