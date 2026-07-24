package com.sms.dto.auth

data class LoginResponse(
    val token: String,
    val type: String = "Bearer",
    val fullName: String,
    val email: String,
    val role: String
)