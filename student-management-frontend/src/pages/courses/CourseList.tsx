import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";

import {
    Add,
    Delete,
    Edit,
    Visibility
} from "@mui/icons-material";

import courseService from "../../services/courseService";

import type {
    Course
} from "../../types/course";

const CourseList = () => {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [courses, setCourses] = useState<Course[]>([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [selectedCourse, setSelectedCourse] =
        useState<Course | null>(null);

    const [openDelete, setOpenDelete] =
        useState(false);

    useEffect(() => {

        loadCourses();

    }, []);

    const loadCourses = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await courseService.getAll();

            setCourses(response);

        } catch (err) {

            console.error(err);

            setError("Failed to load courses.");

        } finally {

            setLoading(false);

        }

    };

    const filteredCourses = useMemo(() => {

        const keyword =
            search.toLowerCase();

        return courses.filter(course =>

            course.courseCode
                .toLowerCase()
                .includes(keyword)

            ||

            course.courseName
                .toLowerCase()
                .includes(keyword)

            ||

            course.semester
                .toLowerCase()
                .includes(keyword)

        );

    }, [courses, search]);

    const confirmDelete = (
        course: Course
    ) => {

        setSelectedCourse(course);

        setOpenDelete(true);

    };

    const handleDelete = async () => {

        if (!selectedCourse) return;

        try {

            await courseService.delete(
                selectedCourse.id
            );

            setOpenDelete(false);

            setSelectedCourse(null);

            loadCourses();

        } catch (err) {

            console.error(err);

            setError(
                "Unable to delete course."
            );

        }

    };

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

    return (

        <Box
            sx={{
                p: 3
            }}
        >

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight="bold"
                >

                    Courses

                </Typography>

                {role === "ADMIN" && (
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() =>
                            navigate("/courses/add")
                        }
                    >

                        Add Course

                    </Button>
                )}

            </Box>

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

            <Card>

                <CardContent>

                    <TextField
                        fullWidth
                        label="Search Courses"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        sx={{
                            mb: 3
                        }}
                    />

                    <TableContainer
                        component={Paper}
                    >

                        <Table>

                            <TableHead>

                                <TableRow>

                                    <TableCell>

                                        Course Code

                                    </TableCell>

                                    <TableCell>

                                        Course Name

                                    </TableCell>

                                    <TableCell>

                                        Credit Hours

                                    </TableCell>

                                    <TableCell>

                                        Semester

                                    </TableCell>

                                    <TableCell
                                        align="center"
                                    >

                                        Actions

                                    </TableCell>

                                </TableRow>

                            </TableHead>

                            <TableBody>

                                {

                                    filteredCourses.length === 0

                                    ?

                                    (

                                        <TableRow>

                                            <TableCell
                                                colSpan={5}
                                                align="center"
                                            >

                                                No courses found.

                                            </TableCell>

                                        </TableRow>

                                    )

                                    :

                                    filteredCourses.map(course => (

                                        <TableRow
                                            key={course.id}
                                            hover
                                        >

                                            <TableCell>

                                                {course.courseCode}

                                            </TableCell>

                                            <TableCell>

                                                {course.courseName}

                                            </TableCell>

                                            <TableCell>

                                                {course.creditHours}

                                            </TableCell>

                                            <TableCell>

                                                {course.semester}

                                            </TableCell>

                                            <TableCell
                                                align="center"
                                            >

                                                <IconButton
                                                    color="primary"
                                                    onClick={() =>
                                                        navigate(`/courses/${course.id}`)
                                                    }
                                                >

                                                    <Visibility />

                                                </IconButton>

                                                {role === "ADMIN" && (
                                                    <>
                                                        <IconButton
                                                            color="warning"
                                                            onClick={() =>
                                                                navigate(`/courses/edit/${course.id}`)
                                                            }
                                                        >

                                                            <Edit />

                                                        </IconButton>

                                                        <IconButton
                                                            color="error"
                                                            onClick={() =>
                                                                confirmDelete(course)
                                                            }
                                                        >

                                                            <Delete />

                                                        </IconButton>
                                                    </>
                                                )}

                                            </TableCell>

                                        </TableRow>

                                    ))

                                }
                                                            </TableBody>

                        </Table>

                    </TableContainer>

                </CardContent>

            </Card>

            <Dialog
                open={openDelete}
                onClose={() =>
                    setOpenDelete(false)
                }
            >

                <DialogTitle>

                    Delete Course

                </DialogTitle>

                <DialogContent>

                    <DialogContentText>

                        Are you sure you want to delete

                        <strong>

                            {" "}
                            {selectedCourse?.courseName}
                            {" "}

                        </strong>

                        ?

                    </DialogContentText>

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() =>
                            setOpenDelete(false)
                        }
                    >

                        Cancel

                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleDelete}
                    >

                        Delete

                    </Button>

                </DialogActions>

            </Dialog>

        </Box>

    );

};

export default CourseList;