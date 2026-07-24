package com.sms.entity

import jakarta.persistence.*
import java.time.LocalDate

@Entity
@Table(name = "enrollments")
class Enrollment(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long = 0,

    @ManyToOne
    @JoinColumn(name = "student_id")
    var student: Student? = null,

    @ManyToOne
    @JoinColumn(name = "course_id")
    var course: Course? = null,

    var enrollmentDate: LocalDate = LocalDate.now(),

    @Column(nullable = false)
    var status: String = "ACTIVE"
)