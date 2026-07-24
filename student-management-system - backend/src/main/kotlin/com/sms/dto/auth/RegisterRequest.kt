package com.sms.dto.auth

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

data class RegisterRequest(

    @field:NotBlank
    val fullName: String,

    @field:Email
    val email: String,

    @field:Size(min = 6)
    val password: String,

    @field:NotBlank
    val phone: String
)