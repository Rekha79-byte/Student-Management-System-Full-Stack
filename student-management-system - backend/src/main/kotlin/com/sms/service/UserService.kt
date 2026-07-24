package com.sms.service

import com.sms.dto.user.UserRequest
import com.sms.dto.user.UserResponse

interface UserService {

    fun getAllUsers(): List<UserResponse>

    fun getUserById(id: Long): UserResponse

    fun createUser(request: UserRequest): UserResponse

    fun updateUser(id: Long, request: UserRequest): UserResponse

    fun deleteUser(id: Long)
}