package com.sms.config

import com.sms.entity.Role
import com.sms.repository.RoleRepository
import org.springframework.boot.CommandLineRunner
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

@Configuration
class DataInitializer {

    @Bean
    fun loadRoles(roleRepository: RoleRepository) = CommandLineRunner {

        if (roleRepository.findByName("ADMIN") == null) {
            roleRepository.save(Role(name = "ADMIN"))
        }

        if (roleRepository.findByName("USER") == null) {
            roleRepository.save(Role(name = "USER"))
        }
    }
}