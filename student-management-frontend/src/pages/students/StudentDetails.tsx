import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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

import studentService from "../../services/studentService";
import type { Student } from "../../types/student";

const StudentDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [student, setStudent] = useState<Student | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        loadStudent();

    }, []);

    const loadStudent = async () => {

        try {

            if (!id) return;

            const response = await studentService.getById(Number(id));

            setStudent(response);

        } catch (err) {

            console.error(err);

            setError("Failed to load student.");

        } finally {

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

    if (!student) {

        return (

            <Alert severity="warning">

                Student not found.

            </Alert>

        );

    }

    return (

        <Box sx={{ p: 3 }}>

            <Card>

                <CardContent>

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        gutterBottom
                    >

                        Student Details

                    </Typography>

                    <Divider sx={{ mb: 3 }} />

                    <Grid container spacing={2}>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography><strong>Student Code:</strong> {student.studentCode}</Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography><strong>First Name:</strong> {student.firstName}</Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography><strong>Last Name:</strong> {student.lastName}</Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography><strong>Email:</strong> {student.email}</Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography><strong>Phone:</strong> {student.phone}</Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography><strong>Gender:</strong> {student.gender}</Typography>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Typography><strong>Address:</strong></Typography>

                            <Typography>

                                {student.address}

                            </Typography>

                        </Grid>

                    </Grid>

                    <Box
                        sx={{
                            mt: 4
                        }}
                    >

                        <Button
                            variant="contained"
                            onClick={() => navigate("/students")}
                        >

                            Back

                        </Button>

                    </Box>

                </CardContent>

            </Card>

        </Box>

    );

};

export default StudentDetails;