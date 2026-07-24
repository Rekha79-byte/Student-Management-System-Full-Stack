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

import studentService from "../../services/studentService";
import type { Student } from "../../types/student";

const StudentList = () => {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [students, setStudents] = useState<Student[]>([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [selectedStudent, setSelectedStudent] =
        useState<Student | null>(null);

    const [openDelete, setOpenDelete] = useState(false);

    useEffect(() => {

        loadStudents();

    }, []);

    const loadStudents = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await studentService.getAll();

            setStudents(response);

        } catch (err) {

            console.error(err);

            setError("Failed to load students.");

        } finally {

            setLoading(false);

        }

    };

    const filteredStudents = useMemo(() => {

        const keyword = search.toLowerCase();

        return students.filter(student =>

            student.studentCode.toLowerCase().includes(keyword) ||

            student.firstName.toLowerCase().includes(keyword) ||

            student.lastName.toLowerCase().includes(keyword) ||

            student.email.toLowerCase().includes(keyword)

        );

    }, [students, search]);

    const confirmDelete = (student: Student) => {

        setSelectedStudent(student);

        setOpenDelete(true);

    };

    const handleDelete = async () => {

        if (!selectedStudent) return;

        try {

            await studentService.delete(selectedStudent.id);

            setOpenDelete(false);

            setSelectedStudent(null);

            loadStudents();

        } catch (err) {

            console.error(err);

            setError("Unable to delete student.");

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

                    Students

                </Typography>

                {role === "ADMIN" && (
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate("/students/add")}
                    >

                        Add Student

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
                        label="Search Students"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        sx={{
                            mb: 3
                        }}
                    />

                    <TableContainer component={Paper}>

                        <Table>

                            <TableHead>

                                <TableRow>

                                    <TableCell>

                                        Student Code

                                    </TableCell>

                                    <TableCell>

                                        Full Name

                                    </TableCell>

                                    <TableCell>

                                        Email

                                    </TableCell>

                                    <TableCell>

                                        Phone

                                    </TableCell>

                                    <TableCell>

                                        Gender

                                    </TableCell>

                                    <TableCell align="center">

                                        Actions

                                    </TableCell>

                                </TableRow>

                            </TableHead>

                            <TableBody>

                                {

                                    filteredStudents.length === 0

                                        ?

                                        (

                                            <TableRow>

                                                <TableCell
                                                    colSpan={6}
                                                    align="center"
                                                >

                                                    No students found.

                                                </TableCell>

                                            </TableRow>

                                        )

                                        :

                                        (

                                            filteredStudents.map(student => (

                                                <TableRow
                                                    key={student.id}
                                                    hover
                                                >

                                                    <TableCell>

                                                        {student.studentCode}

                                                    </TableCell>

                                                    <TableCell>

                                                        {student.firstName} {student.lastName}

                                                    </TableCell>

                                                    <TableCell>

                                                        {student.email}

                                                    </TableCell>

                                                    <TableCell>

                                                        {student.phone}

                                                    </TableCell>

                                                    <TableCell>

                                                        {student.gender}

                                                    </TableCell>

                                                    <TableCell
                                                        align="center"
                                                    >

                                                        <IconButton
                                                            color="primary"
                                                            onClick={() =>
                                                                navigate(`/students/${student.id}`)
                                                            }
                                                        >

                                                            <Visibility />

                                                        </IconButton>

                                                        {role === "ADMIN" && (
                                                            <>
                                                                <IconButton
                                                                    color="warning"
                                                                    onClick={() =>
                                                                        navigate(`/students/edit/${student.id}`)
                                                                    }
                                                                >

                                                                    <Edit />

                                                                </IconButton>

                                                                <IconButton
                                                                    color="error"
                                                                    onClick={() =>
                                                                        confirmDelete(student)
                                                                    }
                                                                >

                                                                    <Delete />

                                                                </IconButton>
                                                            </>
                                                        )}

                                                    </TableCell>

                                                </TableRow>

                                            ))

                                        )

                                }

                            </TableBody>

                        </Table>

                    </TableContainer>

                </CardContent>

            </Card>

            <Dialog
                open={openDelete}
                onClose={() => setOpenDelete(false)}
            >

                <DialogTitle>

                    Delete Student

                </DialogTitle>

                <DialogContent>

                    <DialogContentText>

                        Are you sure you want to delete

                        <strong>

                            {" "}
                            {selectedStudent?.firstName} {selectedStudent?.lastName}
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

export default StudentList;