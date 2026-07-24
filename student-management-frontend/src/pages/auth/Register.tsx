import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import {
    Visibility,
    VisibilityOff
} from "@mui/icons-material";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import authService from "../../services/authService";
import type { RegisterRequest } from "../../types/auth";

interface RegisterForm extends RegisterRequest {
    confirmPassword: string;
}

const schema = yup.object({
    fullName: yup
        .string()
        .required("Full name is required")
        .min(3, "Full name must be at least 3 characters"),

    email: yup
        .string()
        .email("Invalid email address")
        .required("Email is required"),

    phone: yup
        .string()
        .required("Phone number is required")
        .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),

    password: yup
        .string()
        .required("Password is required")
        .min(6, "Password must be at least 6 characters"),

    confirmPassword: yup
        .string()
        .required("Confirm Password is required")
        .oneOf([yup.ref("password")], "Passwords do not match")

}).required();

const Register = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<RegisterForm>({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data: RegisterForm) => {

        try {

            setLoading(true);
            setError("");

            const { confirmPassword, ...request } = data;

            await authService.register(request);

            setSuccess(true);

            setTimeout(() => {

                navigate("/");

            }, 1500);

        } catch (err: any) {

            setError(
                err?.response?.data?.message ||
                "Registration failed. Please try again."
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
                background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
                p: 2
            }}
        >

            <Card
                sx={{
                    width: "100%",
                    maxWidth: 450,
                    borderRadius: 3,
                    boxShadow: 6
                }}
            >

                <CardContent sx={{ p: 4 }}>

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        textAlign="center"
                        gutterBottom
                    >
                        Student Management
                    </Typography>

                    <Typography
                        color="text.secondary"
                        textAlign="center"
                        mb={4}
                    >
                        Create Your Account
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    {success && (
                        <Alert severity="success" sx={{ mb: 2 }}>
                            Registration Successful! Redirecting...
                        </Alert>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <Stack spacing={2.5}>

                            <TextField
                                label="Full Name"
                                fullWidth
                                autoFocus
                                autoComplete="name"
                                disabled={loading}
                                {...register("fullName")}
                                error={!!errors.fullName}
                                helperText={errors.fullName?.message}
                            />

                            <TextField
                                label="Email"
                                type="email"
                                fullWidth
                                autoComplete="email"
                                disabled={loading}
                                {...register("email")}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />

                            <TextField
                                label="Phone Number"
                                type="tel"
                                fullWidth
                                autoComplete="tel"
                                disabled={loading}
                                {...register("phone")}
                                error={!!errors.phone}
                                helperText={errors.phone?.message}
                            />

                            <TextField
                                label="Password"
                                fullWidth
                                autoComplete="new-password"
                                disabled={loading}
                                type={showPassword ? "text" : "password"}
                                {...register("password")}
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }}
                            />

                            <TextField
                                label="Confirm Password"
                                fullWidth
                                autoComplete="new-password"
                                disabled={loading}
                                type={showConfirmPassword ? "text" : "password"}
                                {...register("confirmPassword")}
                                error={!!errors.confirmPassword}
                                helperText={errors.confirmPassword?.message}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() =>
                                                    setShowConfirmPassword(!showConfirmPassword)
                                                }
                                                edge="end"
                                            >
                                                {showConfirmPassword ? (
                                                    <VisibilityOff />
                                                ) : (
                                                    <Visibility />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                disabled={loading || success}
                                sx={{
                                    py: 1.4,
                                    fontWeight: "bold"
                                }}
                            >
                                {loading ? (
                                    <CircularProgress
                                        size={24}
                                        color="inherit"
                                    />
                                ) : (
                                    "Create Account"
                                )}
                            </Button>

                            <Typography
                                textAlign="center"
                                color="text.secondary"
                            >
                                Already have an account?{" "}
                                <Link to="/">
                                    Login
                                </Link>
                            </Typography>

                        </Stack>

                    </form>

                </CardContent>

            </Card>

        </Box>

    );

};

export default Register;