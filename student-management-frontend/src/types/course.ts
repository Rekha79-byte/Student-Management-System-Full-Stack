export interface Course {

    id: number;

    courseCode: string;

    courseName: string;

    creditHours: number;

    semester: string;

}

export interface CourseRequest {

    courseCode: string;

    courseName: string;

    creditHours: number;

    semester: string;

}