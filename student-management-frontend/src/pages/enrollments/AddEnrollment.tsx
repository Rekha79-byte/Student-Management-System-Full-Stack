import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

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

const AddEnrollment = () => {

    const navigate = useNavigate();

    const [students, setStudents] = useState<Student[]>([]);

    const [courses, setCourses] = useState<Course[]>([]);

    const [loading, setLoading] = useState(false);

    const [pageLoading, setPageLoading] = useState(true);

    const [error, setError] = useState("");

    const {

        register,

        handleSubmit,

        formState: {

            errors

        }

    } = useForm<EnrollmentRequest>({

        resolver: yupResolver(schema),

        defaultValues: {

            status: "ACTIVE"

        }

    });

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const [

                studentData,

                courseData

            ] = await Promise.all([

                studentService.getAll(),

                courseService.getAll()

            ]);

            setStudents(studentData);

            setCourses(courseData);

        }

        catch (err) {

            console.error(err);

            setError(

                "Failed to load students and courses."

            );

        }

        finally {

            setPageLoading(false);

        }

    };

    const onSubmit = async (

        data: EnrollmentRequest

    ) => {

        try {

            setLoading(true);

            await enrollmentService.create(data);

            navigate("/enrollments");

        }

        catch (err: any) {

            console.error(err);

            setError(

                err?.response?.data?.message ||

                "Failed to create enrollment."

            );

        }

        finally {

            setLoading(false);

        }

    };

    if (pageLoading) {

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

                        Add Enrollment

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

                                defaultValue=""

                                fullWidth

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

                                defaultValue=""

                                fullWidth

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

                                    disabled={loading}

                                    onClick={() =>

                                        navigate("/enrollments")

                                    }

                                >

                                    Cancel

                                </Button>

                                <Button

                                    type="submit"

                                    variant="contained"

                                    disabled={loading}

                                >

                                    {

                                        loading

                                            ?

                                            <CircularProgress

                                                size={22}

                                                color="inherit"

                                            />

                                            :

                                            "Save Enrollment"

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

export default AddEnrollment;    