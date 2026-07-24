package com.sms.dto.user

data class UserResponse(

    val id: Long,

    val fullName: String,

    val email: String,

    val phone: String,

    val enabled: Boolean,

    val role: String
)