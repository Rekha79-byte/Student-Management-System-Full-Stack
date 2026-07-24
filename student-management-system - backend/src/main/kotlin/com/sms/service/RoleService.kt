package com.sms.service

import com.sms.entity.Role

interface RoleService {

    fun getAllRoles(): List<Role>

    fun getRoleByName(name: String): Role?
}