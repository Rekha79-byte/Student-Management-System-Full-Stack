import {
    Box,
    Card,
    CardContent,
    Grid,
    Stack,
    Typography,
    Avatar,
    Button
} from "@mui/material";

import { Person as PersonIcon } from "@mui/icons-material";

import useAuth from "../../hooks/useAuth";

const Profile = () => {

    const {
        token,
        role,
        username,
        email,
        logout
    } = useAuth();

    const handleLogout = () => {

        logout();

    };

    const jwtPayload = token
        ? JSON.parse(atob(token.split(".")[1]))
        : null;

    const jwtInfo = token
        ? {
            algorithm: "HS256",
            type: "JWT",
            expiresAt: jwtPayload?.exp
                ? new Date(jwtPayload.exp * 1000).toLocaleString()
                : "N/A"
        }
        : null;

    return (

        <Box>

            <Typography
                variant="h4"
                sx={{
                    mb: 3,
                    fontWeight: "bold"
                }}
            >

                Profile

            </Typography>

            <Card
                sx={{
                    maxWidth: 700,
                    mx: "auto"
                }}
            >

                <CardContent>

                    <Stack
                        spacing={4}
                        sx={{
                            alignItems: "center"
                        }}
                    >

                        <Avatar
                            sx={{
                                width: 120,
                                height: 120,
                                bgcolor: "primary.main"
                            }}
                        >

                            <PersonIcon sx={{ fontSize: 70 }} />

                        </Avatar>

                        <Box sx={{ textAlign: "center" }}>

                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: "bold"
                                }}
                            >

                                {username || "User"}

                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                            >

                                {email || "N/A"}

                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 1 }}
                            >

                                Role: {role || "USER"}

                            </Typography>

                        </Box>

                        <Box
                            sx={{
                                width: "100%",
                                maxWidth: 500
                            }}
                        >

                            <Grid container spacing={3}>

                                <Grid size={{ xs: 12, md: 6 }}>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >

                                        Username

                                    </Typography>

                                    <Typography variant="body1">

                                        {username || "N/A"}

                                    </Typography>

                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >

                                        Email

                                    </Typography>

                                    <Typography variant="body1">

                                        {email || "N/A"}

                                    </Typography>

                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >

                                        Full Name

                                    </Typography>

                                    <Typography variant="body1">

                                        N/A

                                    </Typography>

                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >

                                        Age

                                    </Typography>

                                    <Typography variant="body1">

                                        N/A

                                    </Typography>

                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >

                                        Role

                                    </Typography>

                                    <Typography variant="body1">

                                        {role || "USER"}

                                    </Typography>

                                </Grid>

                                {jwtInfo && (
                                    <>

                                        <Grid size={{ xs: 12, md: 6 }}>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >

                                                JWT Type

                                            </Typography>

                                            <Typography variant="body1">

                                                {jwtInfo.type}

                                            </Typography>

                                        </Grid>

                                        <Grid size={{ xs: 12, md: 6 }}>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >

                                                JWT Algorithm

                                            </Typography>

                                            <Typography variant="body1">

                                                {jwtInfo.algorithm}

                                            </Typography>

                                        </Grid>

                                        <Grid size={{ xs: 12 }}>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >

                                                JWT Expires At

                                            </Typography>

                                            <Typography variant="body1">

                                                {jwtInfo.expiresAt}

                                            </Typography>

                                        </Grid>

                                        <Grid size={{ xs: 12 }}>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >

                                                JWT Token

                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    wordBreak: "break-all",
                                                    fontFamily: "monospace",
                                                    fontSize: "0.75rem"
                                                }}
                                            >

                                                {token?.substring(0, 50)}...

                                            </Typography>

                                        </Grid>

                                    </>
                                )}

                            </Grid>

                        </Box>

                        <Button
                            variant="outlined"
                            color="error"
                            onClick={handleLogout}
                            sx={{ mt: 2 }}
                        >

                            Logout

                        </Button>

                    </Stack>

                </CardContent>

            </Card>

        </Box>

    );

};

export default Profile;