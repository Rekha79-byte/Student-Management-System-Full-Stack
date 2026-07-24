package com.sms.dto.user

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank

data class UserRequest(

    @field:NotBlank
    val fullName: String,

    @field:Email
    val email: String,

    @field:NotBlank
    val password: String,

    @field:NotBlank
    val phone: String,

    val roleName: String
)