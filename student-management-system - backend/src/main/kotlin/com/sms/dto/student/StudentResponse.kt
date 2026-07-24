package com.sms.dto.student

data class StudentResponse(

    val id: Long,

    val studentCode: String,

    val firstName: String,

    val lastName: String,

    val email: String,

    val phone: String,

    val address: String,

    val gender: String
)