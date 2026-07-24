package com.sms.dto.course

data class CourseResponse(

    val id: Long,

    val courseCode: String,

    val courseName: String,

    val creditHours: Int,

    val semester: String
)