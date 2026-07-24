import { useEffect, useState } from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {

    Alert,

    Box,

    Button,

    Card,

    CardContent,

    CircularProgress,

    Divider,

    Grid,

    Typography

} from "@mui/material";

import courseService from "../../services/courseService";

import type {

    Course

} from "../../types/course";

const CourseDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [course, setCourse] =
        useState<Course | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    useEffect(() => {

        loadCourse();

    }, []);

    const loadCourse = async () => {

        try {

            if (!id) return;

            const response =
                await courseService.getById(
                    Number(id)
                );

            setCourse(response);

        }

        catch (err) {

            console.error(err);

            setError(
                "Failed to load course."
            );

        }

        finally {

            setLoading(false);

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

    if (error) {

        return (

            <Alert severity="error">

                {error}

            </Alert>

        );

    }

    if (!course) {

        return (

            <Alert severity="warning">

                Course not found.

            </Alert>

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

                        gutterBottom

                    >

                        Course Details

                    </Typography>

                    <Divider

                        sx={{

                            mb: 3

                        }}

                    />

                    <Grid
                        container
                        spacing={2}
                    >

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <Typography>

                                <strong>

                                    Course Code:

                                </strong>

                                {" "}

                                {course.courseCode}

                            </Typography>

                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <Typography>

                                <strong>

                                    Course Name:

                                </strong>

                                {" "}

                                {course.courseName}

                            </Typography>

                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <Typography>

                                <strong>

                                    Credit Hours:

                                </strong>

                                {" "}

                                {course.creditHours}

                            </Typography>

                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <Typography>

                                <strong>

                                    Semester:

                                </strong>

                                {" "}

                                {course.semester}

                            </Typography>

                        </Grid>
                                            </Grid>

                    <Box
                        sx={{
                            mt: 4,
                            display: "flex",
                            justifyContent: "flex-start"
                        }}
                    >

                        <Button
                            variant="contained"
                            onClick={() =>
                                navigate("/courses")
                            }
                        >

                            Back

                        </Button>

                    </Box>

                </CardContent>

            </Card>

        </Box>

    );

};

export default CourseDetails;