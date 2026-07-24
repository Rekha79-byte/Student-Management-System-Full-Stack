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

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import studentService from "../../services/studentService";
import type { StudentRequest } from "../../types/student";

const schema = yup.object({

    studentCode: yup.string().required("Student Code is required"),

    firstName: yup.string().required("First Name is required"),

    lastName: yup.string().required("Last Name is required"),

    email: yup
        .string()
        .email("Invalid email")
        .required("Email is required"),

    phone: yup.string().required("Phone is required"),

    address: yup.string().required("Address is required"),

    gender: yup.string().required("Gender is required")

}).required();

const EditStudent = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const {

        register,

        handleSubmit,

        reset,

        formState: { errors }

    } = useForm<StudentRequest>({
        resolver: yupResolver(schema)
    });

    useEffect(() => {

        loadStudent();

    }, []);

    const loadStudent = async () => {

        try {

            if (!id) return;

            const student = await studentService.getById(Number(id));

            reset({

                studentCode: student.studentCode,

                firstName: student.firstName,

                lastName: student.lastName,

                email: student.email,

                phone: student.phone,

                address: student.address,

                gender: student.gender

            });

        } catch (err: any) {

            console.error(err);

            setError("Failed to load student.");

        } finally {

            setLoading(false);

        }

    };

    const onSubmit = async (data: StudentRequest) => {

        try {

            if (!id) return;

            setSaving(true);

            await studentService.update(Number(id), data);

            navigate("/students");

        } catch (err: any) {

            console.error(err);

            setError(

                err?.response?.data?.message ||

                "Failed to update student."

            );

        } finally {

            setSaving(false);

        }

    };

    if (loading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                mt={5}
            >

                <CircularProgress />

            </Box>

        );

    }

    return (

        <Box sx={{ p: 3 }}>

            <Card>

                <CardContent>

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        mb={3}
                    >

                        Edit Student

                    </Typography>

                    {

                        error && (

                            <Alert
                                severity="error"
                                sx={{ mb: 2 }}
                            >

                                {error}

                            </Alert>

                        )

                    }

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <Stack spacing={2}>

                            <TextField
                                label="Student Code"
                                fullWidth
                                {...register("studentCode")}
                                error={!!errors.studentCode}
                                helperText={errors.studentCode?.message}
                            />

                            <TextField
                                label="First Name"
                                fullWidth
                                {...register("firstName")}
                                error={!!errors.firstName}
                                helperText={errors.firstName?.message}
                            />

                            <TextField
                                label="Last Name"
                                fullWidth
                                {...register("lastName")}
                                error={!!errors.lastName}
                                helperText={errors.lastName?.message}
                            />

                            <TextField
                                label="Email"
                                type="email"
                                fullWidth
                                {...register("email")}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />

                            <TextField
                                label="Phone"
                                fullWidth
                                {...register("phone")}
                                error={!!errors.phone}
                                helperText={errors.phone?.message}
                            />

                            <TextField
                                label="Address"
                                multiline
                                rows={3}
                                fullWidth
                                {...register("address")}
                                error={!!errors.address}
                                helperText={errors.address?.message}
                            />

                            <TextField
                                select
                                label="Gender"
                                fullWidth
                                defaultValue=""
                                {...register("gender")}
                                error={!!errors.gender}
                                helperText={errors.gender?.message}
                            >

                                <MenuItem value="Male">

                                    Male

                                </MenuItem>

                                <MenuItem value="Female">

                                    Female

                                </MenuItem>

                                <MenuItem value="Other">

                                    Other

                                </MenuItem>

                            </TextField>

                            <Stack
                                direction="row"
                                spacing={2}
                            >

                                <Button
                                    variant="outlined"
                                    onClick={() => navigate("/students")}
                                    disabled={saving}
                                >

                                    Cancel

                                </Button>

                                <Button
                                    variant="contained"
                                    type="submit"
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

                                            "Update Student"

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

export default EditStudent;