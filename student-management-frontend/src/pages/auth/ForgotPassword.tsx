import { useState } from "react";
import { Link } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    email: yup
        .string()
        .email("Invalid email")
        .required("Email is required")
}).required();

const ForgotPassword = () => {

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data: any) => {

        try {

            setLoading(true);

            setError("");

            // API call would go here when backend endpoint is available
            // await api.post("/auth/forgot-password", data);

            setSuccess(true);

        } catch (err: any) {

            setError(

                err?.response?.data?.message ||

                "Failed to send reset email. Please try again."

            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <Box

            sx={{

                minHeight: "100vh",

                display: "flex",

                justifyContent: "center",

                alignItems: "center",

                backgroundColor: "#f5f5f5"

            }}

        >

            <Card sx={{ width: 450 }}>

                <CardContent>

                    <Typography

                        variant="h4"

                        sx={{ fontWeight: "bold", textAlign: "center" }}

                        gutterBottom

                    >

                        Student Management

                    </Typography>

                    <Typography

                        color="text.secondary"

                        sx={{ textAlign: "center", mb: 4 }}

                    >

                        Reset your password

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

                    {

                        success && (

                            <Alert

                                severity="success"

                                sx={{ mb: 2 }}

                            >

                                Password reset email sent! Check your inbox.

                            </Alert>

                        )

                    }

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <Stack spacing={3}>

                            <TextField

                                label="Email"

                                fullWidth

                                {...register("email")}

                                error={!!errors.email}

                                helperText={errors.email?.message}

                                disabled={success}

                            />

                            <Button

                                type="submit"

                                variant="contained"

                                size="large"

                                disabled={loading || success}

                            >

                                {

                                    loading

                                        ?

                                        <CircularProgress

                                            size={24}

                                            color="inherit"

                                        />

                                        :

                                        "Send Reset Link"

                                }

                            </Button>

                            <Typography sx={{ textAlign: "center" }}>

                                <Link to="/">

                                    Back to Login

                                </Link>

                            </Typography>

                        </Stack>

                    </form>

                </CardContent>

            </Card>

        </Box>

    );

};

export default ForgotPassword;