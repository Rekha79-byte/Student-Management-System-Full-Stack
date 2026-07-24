import { useState } from "react";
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

import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";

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

const AddCourse = () => {

    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const {

        register,

        handleSubmit,

        formState: {

            errors

        }

    } = useForm<CourseRequest>({

        resolver: yupResolver(schema)

    });

    const onSubmit = async (

        data: CourseRequest

    ) => {

        try {

            setLoading(true);

            setError("");

            await courseService.create(data);

            navigate("/courses");

        }

        catch (err: any) {

            console.error(err);

            setError(

                err?.response?.data?.message ||

                "Failed to create course."

            );

        }

        finally {

            setLoading(false);

        }

    };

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

                        Add Course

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

                        <Stack
                            spacing={2}
                        >

                            <TextField
                                label="Course Code"
                                fullWidth
                                {...register("courseCode")}
                                error={
                                    !!errors.courseCode
                                }
                                helperText={
                                    errors.courseCode?.message
                                }
                            />

                            <TextField
                                label="Course Name"
                                fullWidth
                                {...register("courseName")}
                                error={
                                    !!errors.courseName
                                }
                                helperText={
                                    errors.courseName?.message
                                }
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
                                error={
                                    !!errors.creditHours
                                }
                                helperText={
                                    errors.creditHours?.message
                                }
                            />

                            <TextField
                                select
                                label="Semester"
                                defaultValue=""
                                fullWidth
                                {...register("semester")}
                                error={
                                    !!errors.semester
                                }
                                helperText={
                                    errors.semester?.message
                                }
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
                                    onClick={() =>
                                        navigate("/courses")
                                    }
                                    disabled={loading}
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

                                            "Save Course"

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

export default AddCourse;