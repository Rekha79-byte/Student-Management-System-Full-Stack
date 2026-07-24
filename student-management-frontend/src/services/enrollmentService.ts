import {

    getAllEnrollments,

    getEnrollmentById,

    createEnrollment,

    updateEnrollment,

    deleteEnrollment

} from "../api/enrollmentApi";

import type {

    Enrollment,

    EnrollmentRequest

} from "../types/enrollment";

class EnrollmentService {

    async getAll(): Promise<Enrollment[]> {

        return await getAllEnrollments();

    }

    async getById(

        id: number

    ): Promise<Enrollment> {

        return await getEnrollmentById(id);

    }

    async create(

        request: EnrollmentRequest

    ): Promise<Enrollment> {

        return await createEnrollment(request);

    }

    async update(

        id: number,

        request: EnrollmentRequest

    ): Promise<Enrollment> {

        return await updateEnrollment(

            id,

            request

        );

    }

    async delete(

        id: number

    ): Promise<void> {

        await deleteEnrollment(id);

    }

}

export default new EnrollmentService();