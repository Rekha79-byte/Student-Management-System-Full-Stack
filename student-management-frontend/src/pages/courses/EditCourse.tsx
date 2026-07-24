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

import courseService from "../../services/courseService";

import type {

    CourseRequest

} from "../../types/course";

const schema = yup.object({

    courseCode: yup

        .string()

        .required("Course Code is required"),

    courseName: yup

        .string()

        .required("Course Name is required"),

    creditHours: yup

        .number()

        .typeError("Credit Hours must be a number")

        .positive()

        .integer()

        .required(),

    semester: yup

        .string()

        .required("Semester is required")

}).required();

const EditCourse = () => {

    const { id } = useParams();

    const navigate = useNavigate();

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

    } = useForm<CourseRequest>({

        resolver: yupResolver(schema)

    });

    useEffect(() => {

        loadCourse();

    }, []);

    const loadCourse = async () => {

        try {

            if (!id) return;

            const course = await courseService.getById(Number(id));

            reset({

                courseCode: course.courseCode,

                courseName: course.courseName,

                creditHours: course.creditHours,

                semester: course.semester

            });

        }

        catch (err) {

            console.error(err);

            setError("Failed to load course.");

        }

        finally {

            setLoading(false);

        }

    };

    const onSubmit = async (

        data: CourseRequest

    ) => {

        try {

            if (!id) return;

            setSaving(true);

            await courseService.update(

                Number(id),

                data

            );

            navigate("/courses");

        }

        catch (err: any) {

            console.error(err);

            setError(

                err?.response?.data?.message ||

                "Failed to update course."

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

                        Edit Course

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

                                label="Course Code"

                                fullWidth

                                {...register("courseCode")}

                                error={!!errors.courseCode}

                                helperText={errors.courseCode?.message}

                            />

                            <TextField

                                label="Course Name"

                                fullWidth

                                {...register("courseName")}

                                error={!!errors.courseName}

                                helperText={errors.courseName?.message}

                            />

                            <TextField

                                label="Credit Hours"

                                type="number"

                                fullWidth

                                {...register(

                                    "creditHours",

                                    {

                                        valueAsNumber: true

                                    }

                                )}

                                error={!!errors.creditHours}

                                helperText={errors.creditHours?.message}

                            />

                            <TextField

                                select

                                label="Semester"

                                defaultValue=""

                                fullWidth

                                {...register("semester")}

                                error={!!errors.semester}

                                helperText={errors.semester?.message}

                            >
                                                            <MenuItem value="First">
                                    First Semester
                                </MenuItem>

                                <MenuItem value="Second">
                                    Second Semester
                                </MenuItem>

                                <MenuItem value="Third">
                                    Third Semester
                                </MenuItem>

                                <MenuItem value="Fourth">
                                    Fourth Semester
                                </MenuItem>

                                <MenuItem value="Fifth">
                                    Fifth Semester
                                </MenuItem>

                                <MenuItem value="Sixth">
                                    Sixth Semester
                                </MenuItem>

                                <MenuItem value="Seventh">
                                    Seventh Semester
                                </MenuItem>

                                <MenuItem value="Eighth">
                                    Eighth Semester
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
                                        navigate("/courses")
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

                                            "Update Course"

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

export default EditCourse;    