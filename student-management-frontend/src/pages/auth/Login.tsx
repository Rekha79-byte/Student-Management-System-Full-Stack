import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    CircularProgress,
    FormControlLabel,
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

import type { LoginRequest } from "../../types/auth";
import authService from "../../services/authService";
import useAuth from "../../hooks/useAuth";

const schema = yup.object({
    email: yup
        .string()
        .email("Invalid email")
        .required("Email is required"),

    password: yup
        .string()
        .required("Password is required")
});

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm<LoginRequest>({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data: LoginRequest) => {

        try {

            setLoading(true);

            setError("");

            const response = await authService.login(data);

            login(
    response.token,
    response.role,
    response.username,
    response.email
);

navigate("/dashboard");

        } catch (err: any) {

            setError(

                err?.response?.data?.message ||

                "Invalid email or password"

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

            <Card sx={{ width: 430 }}>

                <CardContent>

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

                        Sign in to continue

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

                        <Stack spacing={3}>

                            <TextField

                                label="Email"

                                fullWidth

                                {...register("email")}

                                error={!!errors.email}

                                helperText={errors.email?.message}

                            />

                            <TextField

                                label="Password"

                                fullWidth

                                type={showPassword ? "text" : "password"}

                                {...register("password")}

                                error={!!errors.password}

                                helperText={errors.password?.message}

                                slotProps={{

                                    input: {

                                        endAdornment: (

                                            <InputAdornment position="end">

                                                <IconButton

                                                    onClick={() =>

                                                        setShowPassword(

                                                            !showPassword

                                                        )

                                                    }

                                                >

                                                    {

                                                        showPassword

                                                            ?

                                                            <VisibilityOff />

                                                            :

                                                            <Visibility />

                                                    }

                                                </IconButton>

                                            </InputAdornment>

                                        )

                                    }

                                }}

                            />

                            <FormControlLabel

                                control={<Checkbox />}

                                label="Remember me"

                            />

                            <Button

                                type="submit"

                                variant="contained"

                                size="large"

                                disabled={loading}

                            >

                                {

                                    loading

                                        ?

                                        <CircularProgress

                                            size={24}

                                            color="inherit"

                                        />

                                        :

                                        "Login"

                                }

                            </Button>

                            <Typography textAlign="center">

                                <Link to="/forgot-password">

                                    Forgot Password?

                                </Link>

                            </Typography>

                            <Typography textAlign="center">

                                Don't have an account?{" "}

                                <Link to="/register">

                                    Register

                                </Link>

                            </Typography>

                        </Stack>

                    </form>

                </CardContent>

            </Card>

        </Box>

    );

};

export default Login;