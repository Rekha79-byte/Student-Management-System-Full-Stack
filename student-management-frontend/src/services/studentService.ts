import {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} from "../api/studentApi";

import type {
    Student,
    StudentRequest
} from "../types/student";

class StudentService {

    async getAll(): Promise<Student[]> {
        return await getAllStudents();
    }

    async getById(id: number): Promise<Student> {
        return await getStudentById(id);
    }

    async create(request: StudentRequest): Promise<Student> {
        return await createStudent(request);
    }

    async update(
        id: number,
        request: StudentRequest
    ): Promise<Student> {
        return await updateStudent(id, request);
    }

    async delete(id: number): Promise<void> {
        await deleteStudent(id);
    }

}

export default new StudentService();