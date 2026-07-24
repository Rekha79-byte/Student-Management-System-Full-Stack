package com.sms.service

import com.sms.dto.user.UserRequest
import com.sms.dto.user.UserResponse
import com.sms.entity.User
import com.sms.exception.DuplicateResourceException
import com.sms.exception.ResourceNotFoundException
import com.sms.mapper.UserMapper
import com.sms.repository.RoleRepository
import com.sms.repository.UserRepository
import org.springframework.stereotype.Service

@Service
class UserServiceImpl(
    private val userRepository: UserRepository,
    private val roleRepository: RoleRepository
) : UserService {

    override fun getAllUsers(): List<UserResponse> =
        userRepository.findAll().map(UserMapper::toResponse)

    override fun getUserById(id: Long): UserResponse {

        val user = userRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("User not found")
            }

        return UserMapper.toResponse(user)
    }

    override fun createUser(request: UserRequest): UserResponse {

        if (userRepository.existsByEmail(request.email)) {
            throw DuplicateResourceException("Email already exists")
        }

        val role = roleRepository.findByName(request.roleName)
            ?: throw ResourceNotFoundException("Role not found")

        val user = User(
            fullName = request.fullName,
            email = request.email,
            password = request.password,
            phone = request.phone,
            enabled = true,
            role = role
        )

        val savedUser = userRepository.save(user)

        return UserMapper.toResponse(savedUser)
    }

    override fun updateUser(
        id: Long,
        request: UserRequest
    ): UserResponse {

        val user = userRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("User not found")
            }

        val role = roleRepository.findByName(request.roleName)
            ?: throw ResourceNotFoundException("Role not found")

        user.fullName = request.fullName
        user.email = request.email
        user.password = request.password
        user.phone = request.phone
        user.role = role

        val updatedUser = userRepository.save(user)

        return UserMapper.toResponse(updatedUser)
    }

    override fun deleteUser(id: Long) {

        val user = userRepository.findById(id)
            .orElseThrow {
                ResourceNotFoundException("User not found")
            }

        userRepository.delete(user)
    }
}