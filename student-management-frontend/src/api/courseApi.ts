import axiosInstance from "./axios";
import type {
    Course,
    CourseRequest
} from "../types/course";

/*
|--------------------------------------------------------------------------
| Get All Courses
|--------------------------------------------------------------------------
*/

export const getAllCourses = async (): Promise<Course[]> => {

    const response = await axiosInstance.get<Course[]>(
        "/courses"
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Get Course By ID
|--------------------------------------------------------------------------
*/

export const getCourseById = async (
    id: number
): Promise<Course> => {

    const response = await axiosInstance.get<Course>(
        `/courses/${id}`
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Create Course
|--------------------------------------------------------------------------
*/

export const createCourse = async (
    request: CourseRequest
): Promise<Course> => {

    const response = await axiosInstance.post<Course>(
        "/courses",
        request
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Update Course
|--------------------------------------------------------------------------
*/

export const updateCourse = async (
    id: number,
    request: CourseRequest
): Promise<Course> => {

    const response = await axiosInstance.put<Course>(
        `/courses/${id}`,
        request
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Delete Course
|--------------------------------------------------------------------------
*/

export const deleteCourse = async (
    id: number
): Promise<void> => {

    await axiosInstance.delete(
        `/courses/${id}`
    );

};