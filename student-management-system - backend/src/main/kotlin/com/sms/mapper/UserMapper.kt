package com.sms.mapper

import com.sms.dto.user.UserResponse
import com.sms.entity.User

object UserMapper {

    fun toResponse(user: User): UserResponse {

        return UserResponse(
            id = user.id,
            fullName = user.fullName,
            email = user.email,
            phone = user.phone,
            enabled = user.enabled,
            role = user.role?.name ?: ""
        )
    }
}