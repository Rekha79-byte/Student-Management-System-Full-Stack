import {
    Box,
    Card,
    CardContent,
    Container,
    Grid,
    Stack,
    Typography
} from "@mui/material";

import {
    School as SchoolIcon,
    Code as CodeIcon,
    Storage as StorageIcon,
    Security as SecurityIcon,
    Devices as DevicesIcon,
    Language as LanguageIcon,
    AccountCircle as AccountCircleIcon
} from "@mui/icons-material";

const techStack = [
    { name: "Kotlin", icon: <CodeIcon /> },
    { name: "Spring Boot", icon: <StorageIcon /> },
    { name: "React", icon: <DevicesIcon /> },
    { name: "TypeScript", icon: <LanguageIcon /> },
    { name: "Material UI", icon: <SchoolIcon /> },
    { name: "MySQL", icon: <StorageIcon /> },
    { name: "JWT Authentication", icon: <SecurityIcon /> }
];

const About = () => {

    return (

        <Box>

            <Container maxWidth="md">

                <Card sx={{ mb: 4 }}>

                    <CardContent sx={{ textAlign: "center", py: 5 }}>

                        <SchoolIcon
                            sx={{ fontSize: 80, color: "primary.main", mb: 2 }}
                        />

                        <Typography
                            variant="h3"
                            component="h1"
                            sx={{ mb: 2, fontWeight: "bold" }}
                        >

                            Student Management System

                        </Typography>

                        <Typography
                            variant="h6"
                            color="text.secondary"
                            sx={{ mb: 3 }}
                        >

                            A comprehensive web application for managing students,
                            courses, enrollments, and users with role-based access control.

                        </Typography>

                        <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{ maxWidth: 700, mx: "auto", lineHeight: 1.8 }}
                        >

                            This system provides a secure and intuitive interface for
                            educational institutions to manage their academic data.
                            Built with a Kotlin Spring Boot backend and a React
                            TypeScript frontend, it supports JWT-based authentication,
                            role-based authorization, and full CRUD operations for
                            students, courses, and enrollments.

                        </Typography>

                    </CardContent>

                </Card>

                <Card>

                    <CardContent>

                        <Typography
                            variant="h5"
                            sx={{ mb: 3, fontWeight: "bold", textAlign: "center" }}
                        >

                            Technology Stack

                        </Typography>

                        <Grid container spacing={3}>

                            {techStack.map((tech) => (
                                <Grid
                                    key={tech.name}
                                    size={{ xs: 12, sm: 6, md: 4 }}
                                >

                                    <Card
                                        variant="outlined"
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            p: 2,
                                            height: "100%"
                                        }}
                                    >

                                        <Box sx={{ color: "primary.main" }}>
                                            {tech.icon}
                                        </Box>

                                        <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                                            {tech.name}
                                        </Typography>

                                    </Card>

                                </Grid>
                            ))}

                        </Grid>

                    </CardContent>

                </Card>

                <Box sx={{ mt: 4, textAlign: "center" }}>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >

                        <Stack
                            direction="row"
                            spacing={1}
                            justifyContent="center"
                            alignItems="center"
                        >

                            <AccountCircleIcon fontSize="small" />

                            <span>Developed with ❤️ for Student Management</span>

                        </Stack>

                    </Typography>

                </Box>

            </Container>

        </Box>

    );

};

export default About;
