package com.sms.entity

import jakarta.persistence.*

@Entity
@Table(name = "courses")
class Course(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long = 0,

    @Column(nullable = false, unique = true)
    var courseCode: String = "",

    @Column(nullable = false)
    var courseName: String = "",

    @Column(nullable = false)
    var creditHours: Int = 0,

    @Column(nullable = false)
    var semester: String = "",

    @OneToMany(
        mappedBy = "course",
        cascade = [CascadeType.ALL],
        orphanRemoval = true
    )
    var enrollments: MutableList<Enrollment> = mutableListOf()
)