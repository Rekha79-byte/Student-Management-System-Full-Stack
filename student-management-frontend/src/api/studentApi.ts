import api from "./axios";

import type {
    Student,
    StudentRequest
} from "../types/student";

/*
 * GET ALL STUDENTS
 */
export const getAllStudents = async (): Promise<Student[]> => {

    const response = await api.get<Student[]>("/students");

    return response.data;

};

/*
 * GET STUDENT BY ID
 */
export const getStudentById = async (
    id: number
): Promise<Student> => {

    const response = await api.get<Student>(`/students/${id}`);

    return response.data;

};

/*
 * CREATE STUDENT
 */
export const createStudent = async (
    request: StudentRequest
): Promise<Student> => {

    const response = await api.post<Student>(
        "/students",
        request
    );

    return response.data;

};

/*
 * UPDATE STUDENT
 */
export const updateStudent = async (
    id: number,
    request: StudentRequest
): Promise<Student> => {

    const response = await api.put<Student>(
        `/students/${id}`,
        request
    );

    return response.data;

};

/*
 * DELETE STUDENT
 */
export const deleteStudent = async (
    id: number
): Promise<void> => {

    await api.delete(`/students/${id}`);

};