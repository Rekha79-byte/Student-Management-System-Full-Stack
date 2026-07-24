import api from "./axios";

export interface DashboardStats {
    totalStudents: number;
    totalCourses: number;
    totalEnrollments: number;
    totalUsers: number;
}

export interface CourseEnrollmentData {
    courseName: string;
    enrollmentCount: number;
}

export const getDashboardStats = () =>
    api.get<DashboardStats>("/stats/dashboard");

export const getStudentsPerCourse = () =>
    api.get<CourseEnrollmentData[]>("/stats/students-per-course");

export const getEnrollmentStatistics = () =>
    api.get<any[]>("/stats/enrollment-statistics");
