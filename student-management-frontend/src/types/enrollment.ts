export interface Enrollment {

    id: number;

    studentName: string;

    courseName: string;

    enrollmentDate: string;

    status: string;

}

export interface EnrollmentRequest {

    studentId: number;

    courseId: number;

    status: string;

}