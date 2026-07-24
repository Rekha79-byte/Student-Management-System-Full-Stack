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

import enrollmentService from "../../services/enrollmentService";

import type {

    Enrollment

} from "../../types/enrollment";

const EnrollmentDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [

        enrollment,

        setEnrollment

    ] = useState<Enrollment | null>(null);

    const [

        loading,

        setLoading

    ] = useState(true);

    const [

        error,

        setError

    ] = useState("");

    useEffect(() => {

        loadEnrollment();

    }, []);

    const loadEnrollment = async () => {

        try {

            if (!id) return;

            const response = await enrollmentService.getById(

                Number(id)

            );

            setEnrollment(response);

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

    if (!enrollment) {

        return (

            <Alert severity="warning">

                Enrollment not found.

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

                        Enrollment Details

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

                                    Student Name:

                                </strong>

                                {" "}

                                {enrollment.studentName}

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

                                {enrollment.courseName}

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

                                    Enrollment Date:

                                </strong>

                                {" "}

                                {enrollment.enrollmentDate}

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

                                    Status:

                                </strong>

                                {" "}

                                {enrollment.status}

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

                                navigate("/enrollments")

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

export default EnrollmentDetails;