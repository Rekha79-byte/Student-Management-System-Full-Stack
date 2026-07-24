import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    CircularProgress,
    Grid,
    Typography
} from "@mui/material";

import {
    School as SchoolIcon,
    MenuBook as MenuBookIcon,
    Assignment as AssignmentIcon,
    Group as GroupIcon
} from "@mui/icons-material";

import { getDashboardStats } from "../../api/statsApi";

import type { DashboardStats } from "../../api/statsApi";

import useAuth from "../../hooks/useAuth";

const Dashboard = () => {

    const navigate = useNavigate();

    const { role } = useAuth();

    const [stats, setStats] = useState<DashboardStats | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        loadStats();

    }, []);

    const loadStats = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await getDashboardStats();

            setStats(response.data);

        } catch (err) {

            console.error(err);

            setError("Failed to load dashboard statistics.");

        } finally {

            setLoading(false);

        }

    };

    const statCards = [
        {
            title: "Total Students",
            value: stats?.totalStudents ?? "--",
            icon: <SchoolIcon sx={{ fontSize: 40, color: "primary.main" }} />
        },
        {
            title: "Total Courses",
            value: stats?.totalCourses ?? "--",
            icon: <MenuBookIcon sx={{ fontSize: 40, color: "primary.main" }} />
        },
        {
            title: "Total Enrollments",
            value: stats?.totalEnrollments ?? "--",
            icon: <AssignmentIcon sx={{ fontSize: 40, color: "primary.main" }} />
        },
        {
            title: "Total Users",
            value: stats?.totalUsers ?? "--",
            icon: <GroupIcon sx={{ fontSize: 40, color: "primary.main" }} />
        }
    ];

    if (loading) {

        return (

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 6
                }}
            >

                <CircularProgress />

            </Box>

        );

    }

    if (role !== "ADMIN") {

        return (

            <Box>

                <Typography
                    variant="h4"
                    sx={{ mb: 3, fontWeight: "bold" }}
                >

                    Welcome User

                </Typography>

                <Alert
                    severity="info"
                    sx={{ mb: 3 }}
                >

                    You have read-only access.

                </Alert>

                <Grid container spacing={3}>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                        <Card>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    sx={{ mb: 2, fontWeight: "bold" }}
                                >

                                    View Students

                                </Typography>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={() => navigate("/students")}
                                >

                                    Go to Students

                                </Button>

                            </CardContent>

                        </Card>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                        <Card>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    sx={{ mb: 2, fontWeight: "bold" }}
                                >

                                    View Courses

                                </Typography>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={() => navigate("/courses")}
                                >

                                    Go to Courses

                                </Button>

                            </CardContent>

                        </Card>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                        <Card>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    sx={{ mb: 2, fontWeight: "bold" }}
                                >

                                    View Enrollments

                                </Typography>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={() => navigate("/enrollments")}
                                >

                                    Go to Enrollments

                                </Button>

                            </CardContent>

                        </Card>

                    </Grid>

                </Grid>

            </Box>

        );

    }

    return (

        <Box>

            <Typography
                variant="h4"
                sx={{ mb: 3, fontWeight: "bold" }}
            >

                Dashboard

            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Grid container spacing={3} sx={{ mb: 4 }}>

                {statCards.map((card) => (
                    <Grid
                        key={card.title}
                        size={{ xs: 12, sm: 6, md: 3 }}
                    >

                        <Card>

                            <CardHeader
                                avatar={card.icon}
                                title={card.title}
                            />

                            <CardContent>

                                <Typography
                                    variant="h3"
                                    component="div"
                                    sx={{ fontWeight: "bold" }}
                                >

                                    {card.value}

                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>
                ))}

            </Grid>

            <Card>

                <CardHeader title="Quick Actions" />

                <CardContent>

                    <Grid container spacing={2}>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <Button
                                variant="contained"
                                startIcon={<SchoolIcon />}
                                fullWidth
                                size="large"
                                onClick={() => navigate("/students")}
                            >

                                Students

                            </Button>

                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <Button
                                variant="contained"
                                startIcon={<MenuBookIcon />}
                                fullWidth
                                size="large"
                                onClick={() => navigate("/courses")}
                            >

                                Courses

                            </Button>

                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <Button
                                variant="contained"
                                startIcon={<AssignmentIcon />}
                                fullWidth
                                size="large"
                                onClick={() => navigate("/enrollments")}
                            >

                                Enrollments

                            </Button>

                        </Grid>

                    </Grid>

                </CardContent>

            </Card>

        </Box>

    );

};

export default Dashboard;
