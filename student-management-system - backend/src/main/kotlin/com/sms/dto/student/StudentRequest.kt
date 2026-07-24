package com.sms.dto.student

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank

data class StudentRequest(

    @field:NotBlank
    val studentCode: String,

    @field:NotBlank
    val firstName: String,

    @field:NotBlank
    val lastName: String,

    @field:Email
    val email: String,

    @field:NotBlank
    val phone: String,

    @field:NotBlank
    val address: String,

    val gender: String
)