import {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
} from "../api/courseApi";

import type {
    Course,
    CourseRequest
} from "../types/course";

class CourseService {

    async getAll(): Promise<Course[]> {

        return await getAllCourses();

    }

    async getById(
        id: number
    ): Promise<Course> {

        return await getCourseById(id);

    }

    async create(
        request: CourseRequest
    ): Promise<Course> {

        return await createCourse(request);

    }

    async update(
        id: number,
        request: CourseRequest
    ): Promise<Course> {

        return await updateCourse(
            id,
            request
        );

    }

    async delete(
        id: number
    ): Promise<void> {

        await deleteCourse(id);

    }

}

export default new CourseService();