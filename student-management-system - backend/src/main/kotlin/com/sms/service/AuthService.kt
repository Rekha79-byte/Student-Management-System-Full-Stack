package com.sms.service

import com.sms.dto.auth.LoginRequest
import com.sms.dto.auth.LoginResponse
import com.sms.dto.auth.RegisterRequest

interface AuthService {

    fun register(request: RegisterRequest): String

    fun login(request: LoginRequest): LoginResponse
}