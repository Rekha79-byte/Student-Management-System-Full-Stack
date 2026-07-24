package com.sms.service

import com.sms.entity.Role
import com.sms.repository.RoleRepository
import org.springframework.stereotype.Service

@Service
class RoleServiceImpl(
    private val roleRepository: RoleRepository
) : RoleService {

    override fun getAllRoles(): List<Role> =
        roleRepository.findAll()

    override fun getRoleByName(name: String): Role? =
        roleRepository.findByName(name)
}