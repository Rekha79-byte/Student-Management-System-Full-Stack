package com.sms.entity

import jakarta.persistence.*
import java.time.LocalDate

@Entity
@Table(name = "students")
class Student(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long = 0,

    @Column(nullable = false, unique = true)
    var studentCode: String = "",

    @Column(nullable = false)
    var firstName: String = "",

    @Column(nullable = false)
    var lastName: String = "",

    @Column(nullable = false, unique = true)
    var email: String = "",

    @Column(nullable = false)
    var phone: String = "",

    @Column(nullable = false)
    var address: String = "",

    var dateOfBirth: LocalDate? = null,

    @Column(nullable = false)
    var gender: String = "",

    @OneToMany(
        mappedBy = "student",
        cascade = [CascadeType.ALL],
        orphanRemoval = true
    )
    var enrollments: MutableList<Enrollment> = mutableListOf()
)