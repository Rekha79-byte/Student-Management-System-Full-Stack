package com.sms.exception

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.MethodArgumentNotValidException
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice

@RestControllerAdvice
class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException::class)
    fun handleNotFound(ex: ResourceNotFoundException): ResponseEntity<Map<String, String>> {

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(mapOf("message" to ex.message.orEmpty()))
    }

    @ExceptionHandler(DuplicateResourceException::class)
    fun handleDuplicate(ex: DuplicateResourceException): ResponseEntity<Map<String, String>> {

        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(mapOf("message" to ex.message.orEmpty()))
    }

    @ExceptionHandler(MethodArgumentNotValidException::class)
    fun validation(ex: MethodArgumentNotValidException): ResponseEntity<Map<String, String>> {

        val errors = mutableMapOf<String, String>()

        ex.bindingResult.fieldErrors.forEach {
            errors[it.field] = it.defaultMessage ?: "Invalid value"
        }

        return ResponseEntity.badRequest().body(errors)
    }

    @ExceptionHandler(Exception::class)
    fun exception(ex: Exception): ResponseEntity<Map<String, String>> {

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(mapOf("message" to ex.message.orEmpty()))
    }
}