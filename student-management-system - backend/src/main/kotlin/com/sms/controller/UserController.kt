package com.sms.controller

import com.sms.dto.user.UserRequest
import com.sms.dto.user.UserResponse
import com.sms.service.UserService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = ["http://localhost:5173"])
class UserController(
    private val userService: UserService
) {

    @GetMapping
    fun getAllUsers(): List<UserResponse> =
        userService.getAllUsers()

    @GetMapping("/{id}")
    fun getUser(@PathVariable id: Long): UserResponse =
        userService.getUserById(id)

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    fun create(
        @Valid @RequestBody request: UserRequest
    ): UserResponse =
        userService.createUser(request)

    @PutMapping("/{id}")
    fun update(
        @PathVariable id: Long,
        @Valid @RequestBody request: UserRequest
    ): UserResponse =
        userService.updateUser(id, request)

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    fun delete(@PathVariable id: Long) =
        userService.deleteUser(id)
}