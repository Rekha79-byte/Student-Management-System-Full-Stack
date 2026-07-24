import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import {

    Alert,

    Box,

    Button,

    Card,

    CardContent,

    CircularProgress,

    MenuItem,

    Stack,

    TextField,

    Typography

} from "@mui/material";

import {

    useForm

} from "react-hook-form";

import {

    yupResolver

} from "@hookform/resolvers/yup";

import * as yup from "yup";

import enrollmentService from "../../services/enrollmentService";

import studentService from "../../services/studentService";

import courseService from "../../services/courseService";

import type {

    Enrollment,

    EnrollmentRequest

} from "../../types/enrollment";

import type {

    Student

} from "../../types/student";

import type {

    Course

} from "../../types/course";

const schema = yup.object({

    studentId: yup

        .number()

        .typeError("Student is required")

        .required(),

    courseId: yup

        .number()

        .typeError("Course is required")

        .required(),

    status: yup

        .string()

        .required("Status is required")

}).required();

const EditEnrollment = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [students, setStudents] = useState<Student[]>([]);

    const [courses, setCourses] = useState<Course[]>([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const {

        register,

        handleSubmit,

        reset,

        formState: {

            errors

        }

    } = useForm<EnrollmentRequest>({

        resolver: yupResolver(schema)

    });

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            if (!id) return;

            const [

                enrollment,

                studentList,

                courseList

            ] = await Promise.all([

                enrollmentService.getById(Number(id)),

                studentService.getAll(),

                courseService.getAll()

            ]);

            setStudents(studentList);

            setCourses(courseList);

            const selectedStudent = studentList.find(

                student =>

                    student.fullName === enrollment.studentName

            );

            const selectedCourse = courseList.find(

                course =>

                    course.courseName === enrollment.courseName

            );

            reset({

                studentId: selectedStudent?.id ?? 0,

                courseId: selectedCourse?.id ?? 0,

                status: enrollment.status

            });

        }

        catch (err) {

            console.error(err);

            setError(

                "Failed to load enrollment."

            );

        }

        finally {

            setLoading(false);

        }

    };

    const onSubmit = async (

        data: EnrollmentRequest

    ) => {

        try {

            if (!id) return;

            setSaving(true);

            await enrollmentService.update(

                Number(id),

                data

            );

            navigate("/enrollments");

        }

        catch (err: any) {

            console.error(err);

            setError(

                err?.response?.data?.message ||

                "Failed to update enrollment."

            );

        }

        finally {

            setSaving(false);

        }

    };

    if (loading) {

        return (

            <Box

                sx={{

                    display: "flex",

                    justifyContent: "center",

                    mt: 5

                }}

            >

                <CircularProgress />

            </Box>

        );

    }

    return (

        <Box

            sx={{

                p: 3

            }}

        >

            <Card>

                <CardContent>

                    <Typography

                        variant="h4"

                        fontWeight="bold"

                        sx={{

                            mb: 3

                        }}

                    >

                        Edit Enrollment

                    </Typography>

                    {

                        error && (

                            <Alert

                                severity="error"

                                sx={{

                                    mb: 2

                                }}

                            >

                                {error}

                            </Alert>

                        )

                    }

                    <form

                        onSubmit={handleSubmit(onSubmit)}

                    >

                        <Stack spacing={2}>

                            <TextField

                                select

                                label="Student"

                                fullWidth

                                defaultValue=""

                                {...register(

                                    "studentId",

                                    {

                                        valueAsNumber: true

                                    }

                                )}

                                error={!!errors.studentId}

                                helperText={errors.studentId?.message}

                            >
                                                             {

                                    students.map(

                                        (student) => (

                                            <MenuItem
                                                key={student.id}
                                                value={student.id}
                                            >

                                                {student.fullName}

                                            </MenuItem>

                                        )

                                    )

                                }

                            </TextField>

                            <TextField

                                select

                                label="Course"

                                fullWidth

                                defaultValue=""

                                {...register(

                                    "courseId",

                                    {

                                        valueAsNumber: true

                                    }

                                )}

                                error={!!errors.courseId}

                                helperText={errors.courseId?.message}

                            >

                                {

                                    courses.map(

                                        (course) => (

                                            <MenuItem
                                                key={course.id}
                                                value={course.id}
                                            >

                                                {course.courseName}

                                            </MenuItem>

                                        )

                                    )

                                }

                            </TextField>

                            <TextField

                                select

                                label="Status"

                                fullWidth

                                defaultValue="ACTIVE"

                                {...register("status")}

                                error={!!errors.status}

                                helperText={errors.status?.message}

                            >

                                <MenuItem value="ACTIVE">

                                    ACTIVE

                                </MenuItem>

                                <MenuItem value="INACTIVE">

                                    INACTIVE

                                </MenuItem>

                            </TextField>

                            <Stack

                                direction="row"

                                spacing={2}

                            >

                                <Button

                                    variant="outlined"

                                    disabled={saving}

                                    onClick={() =>

                                        navigate("/enrollments")

                                    }

                                >

                                    Cancel

                                </Button>

                                <Button

                                    type="submit"

                                    variant="contained"

                                    disabled={saving}

                                >

                                    {

                                        saving

                                            ?

                                            <CircularProgress

                                                size={22}

                                                color="inherit"

                                            />

                                            :

                                            "Update Enrollment"

                                    }

                                </Button>

                            </Stack>

                        </Stack>

                    </form>

                </CardContent>

            </Card>

        </Box>

    );

};

export default EditEnrollment;   