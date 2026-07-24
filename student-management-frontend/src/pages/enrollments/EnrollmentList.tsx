import { useEffect, useState } from "react";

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

    Stack,

    Table,

    TableBody,

    TableCell,

    TableContainer,

    TableHead,

    TableRow,

    TextField,

    Typography

} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";

import EditIcon from "@mui/icons-material/Edit";

import DeleteIcon from "@mui/icons-material/Delete";

import AddIcon from "@mui/icons-material/Add";

import enrollmentService from "../../services/enrollmentService";

import type {

    Enrollment

} from "../../types/enrollment";

const EnrollmentList = () => {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

    const [filteredEnrollments, setFilteredEnrollments] = useState<Enrollment[]>([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [deleteId, setDeleteId] = useState<number | null>(null);

    useEffect(() => {

        loadEnrollments();

    }, []);

    useEffect(() => {

        const keyword = search.toLowerCase();

        setFilteredEnrollments(

            enrollments.filter(

                enrollment =>

                    enrollment.studentName.toLowerCase().includes(keyword) ||

                    enrollment.courseName.toLowerCase().includes(keyword) ||

                    enrollment.status.toLowerCase().includes(keyword)

            )

        );

    }, [

        search,

        enrollments

    ]);

    const loadEnrollments = async () => {

        try {

            setLoading(true);

            const data = await enrollmentService.getAll();

            setEnrollments(data);

            setFilteredEnrollments(data);

        }

        catch (err) {

            console.error(err);

            setError("Failed to load enrollments.");

        }

        finally {

            setLoading(false);

        }

    };

    const handleDelete = async () => {

        if (deleteId === null) return;

        try {

            await enrollmentService.delete(deleteId);

            setDeleteId(null);

            loadEnrollments();

        }

        catch (err) {

            console.error(err);

            setError("Failed to delete enrollment.");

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

                    <Stack

                        direction="row"

                        justifyContent="space-between"

                        alignItems="center"

                        sx={{

                            mb: 3

                        }}

                    >

                        <Typography

                            variant="h4"

                            fontWeight="bold"

                        >

                            Enrollments

                        </Typography>

                        {role === "ADMIN" && (
                            <Button

                                variant="contained"

                                startIcon={<AddIcon />}

                                onClick={() =>

                                    navigate("/enrollments/add")

                                }

                            >

                                Add Enrollment

                            </Button>
                        )}

                    </Stack>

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

                    <TextField

                        label="Search"

                        fullWidth

                        value={search}

                        onChange={(e) =>

                            setSearch(e.target.value)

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

                                        Student

                                    </TableCell>

                                    <TableCell>

                                        Course

                                    </TableCell>

                                    <TableCell>

                                        Enrollment Date

                                    </TableCell>

                                    <TableCell>

                                        Status

                                    </TableCell>

                                    <TableCell align="center">

                                        Actions

                                    </TableCell>

                                </TableRow>

                            </TableHead>

                            <TableBody>
                                                            {

                                    filteredEnrollments.length === 0 ? (

                                        <TableRow>

                                            <TableCell
                                                colSpan={5}
                                                align="center"
                                            >

                                                No enrollments found.

                                            </TableCell>

                                        </TableRow>

                                    ) : (

                                        filteredEnrollments.map(

                                            (enrollment) => (

                                                <TableRow
                                                    key={enrollment.id}
                                                >

                                                    <TableCell>

                                                        {enrollment.studentName}

                                                    </TableCell>

                                                    <TableCell>

                                                        {enrollment.courseName}

                                                    </TableCell>

                                                    <TableCell>

                                                        {enrollment.enrollmentDate}

                                                    </TableCell>

                                                    <TableCell>

                                                        {enrollment.status}

                                                    </TableCell>

                                                    <TableCell
                                                        align="center"
                                                    >

                                                        <IconButton
                                                            color="primary"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/enrollments/${enrollment.id}`
                                                                )
                                                            }
                                                        >

                                                            <VisibilityIcon />

                                                        </IconButton>

                                                        {role === "ADMIN" && (
                                                            <>
                                                                <IconButton
                                                                    color="success"
                                                                    onClick={() =>
                                                                        navigate(
                                                                            `/enrollments/edit/${enrollment.id}`
                                                                        )
                                                                    }
                                                                >

                                                                    <EditIcon />

                                                                </IconButton>

                                                                <IconButton
                                                                    color="error"
                                                                    onClick={() =>
                                                                        setDeleteId(
                                                                            enrollment.id
                                                                        )
                                                                    }
                                                                >

                                                                    <DeleteIcon />

                                                                </IconButton>
                                                            </>
                                                        )}

                                                    </TableCell>

                                                </TableRow>

                                            )

                                        )

                                    )

                                }

                            </TableBody>

                        </Table>

                    </TableContainer>

                </CardContent>

            </Card>

            <Dialog
                open={deleteId !== null}
                onClose={() => setDeleteId(null)}
            >

                <DialogTitle>

                    Delete Enrollment

                </DialogTitle>

                <DialogContent>

                    <DialogContentText>

                        Are you sure you want to delete this enrollment?

                    </DialogContentText>

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() =>
                            setDeleteId(null)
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

export default EnrollmentList;