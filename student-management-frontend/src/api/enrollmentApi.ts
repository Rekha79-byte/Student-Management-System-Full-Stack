import axiosInstance from "./axios";

import type {
    Enrollment,
    EnrollmentRequest
} from "../types/enrollment";

/*
|--------------------------------------------------------------------------
| Get All Enrollments
|--------------------------------------------------------------------------
*/

export const getAllEnrollments = async (): Promise<Enrollment[]> => {

    const response = await axiosInstance.get<Enrollment[]>(
        "/enrollments"
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Get Enrollment By ID
|--------------------------------------------------------------------------
*/

export const getEnrollmentById = async (
    id: number
): Promise<Enrollment> => {

    const response = await axiosInstance.get<Enrollment>(
        `/enrollments/${id}`
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Create Enrollment
|--------------------------------------------------------------------------
*/

export const createEnrollment = async (
    request: EnrollmentRequest
): Promise<Enrollment> => {

    const response = await axiosInstance.post<Enrollment>(
        "/enrollments",
        request
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Update Enrollment
|--------------------------------------------------------------------------
*/

export const updateEnrollment = async (
    id: number,
    request: EnrollmentRequest
): Promise<Enrollment> => {

    const response = await axiosInstance.put<Enrollment>(
        `/enrollments/${id}`,
        request
    );

    return response.data;

};

/*
|--------------------------------------------------------------------------
| Delete Enrollment
|--------------------------------------------------------------------------
*/

export const deleteEnrollment = async (
    id: number
): Promise<void> => {

    await axiosInstance.delete(
        `/enrollments/${id}`
    );

};