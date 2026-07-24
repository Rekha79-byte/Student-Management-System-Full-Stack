package com.sms.dto.course

data class CourseRequest(

    val courseCode: String,

    val courseName: String,

    val creditHours: Int,

    val semester: String
)