package com.sms.service

import com.sms.dto.auth.LoginRequest
import com.sms.dto.auth.LoginResponse
import com.sms.dto.auth.RegisterRequest
import com.sms.entity.User
import com.sms.exception.DuplicateResourceException
import com.sms.exception.ResourceNotFoundException
import com.sms.repository.RoleRepository
import com.sms.repository.UserRepository
import com.sms.security.JwtUtil
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service

@Service
class AuthServiceImpl(
    private val userRepository: UserRepository,
    private val roleRepository: RoleRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtUtil: JwtUtil
) : AuthService {

    override fun register(request: RegisterRequest): String {

        if (userRepository.existsByEmail(request.email)) {
            throw DuplicateResourceException("Email already exists")
        }

        val role = roleRepository.findByName("USER")
            ?: throw ResourceNotFoundException("Default USER role not found")

        val encodedPassword = requireNotNull(passwordEncoder.encode(request.password)) {
            "Password encoding failed"
        }

        val user = User(
            fullName = request.fullName,
            email = request.email,
            password = encodedPassword,
            phone = request.phone,
            enabled = true,
            role = role
        )

        userRepository.save(user)

        return "User registered successfully."
    }

    override fun login(request: LoginRequest): LoginResponse {

        val user = userRepository.findByEmail(request.email)
            ?: throw ResourceNotFoundException("Invalid email or password")

        if (!passwordEncoder.matches(request.password, user.password)) {
            throw ResourceNotFoundException("Invalid email or password")
        }

        val token = jwtUtil.generateToken(user.email)

        return LoginResponse(
            token = token,
            fullName = user.fullName,
            email = user.email,
            role = user.role?.name ?: "USER"
        )
    }
}