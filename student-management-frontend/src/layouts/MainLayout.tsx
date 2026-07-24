import {
    AppBar,
    Box,
    CssBaseline,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";

import {
    Menu as MenuIcon,
    Dashboard as DashboardIcon,
    People as PeopleIcon,
    Book as BookIcon,
    Assignment as AssignmentIcon,
    Person as PersonIcon,
    Logout as LogoutIcon,
    Brightness4 as Brightness4Icon,
    Brightness7 as Brightness7Icon,
    Info as InfoIcon
} from "@mui/icons-material";

import { useState } from "react";

import { useNavigate, useLocation, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";

import { useThemeMode } from "../context/ThemeContext";

const drawerWidth = 240;

const MainLayout = () => {

    const theme = useTheme();

    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const [mobileOpen, setMobileOpen] = useState(false);

    const navigate = useNavigate();

    const location = useLocation();

    const { logout } = useAuth();

    const { darkMode, toggleDarkMode } = useThemeMode();

    const handleDrawerToggle = () => {

        setMobileOpen(!mobileOpen);

    };

    const menuItems = [
        { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
        { text: "Students", icon: <PeopleIcon />, path: "/students" },
        { text: "Courses", icon: <BookIcon />, path: "/courses" },
        { text: "Enrollments", icon: <AssignmentIcon />, path: "/enrollments" },
        { text: "Profile", icon: <PersonIcon />, path: "/profile" },
        { text: "About", icon: <InfoIcon />, path: "/about" }
    ];

    const drawer = (
        <div>
            <Toolbar
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    px: 2,
                    py: 3
                }}
            >
                <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold" }}
                    color="primary"
                >
                    Student Management
                </Typography>
            </Toolbar>

            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton
                            selected={location.pathname === item.path}
                            onClick={() => {
                                navigate(item.path);
                                if (isMobile) setMobileOpen(false);
                            }}
                        >
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
                <ListItem disablePadding>
                    <ListItemButton
                        onClick={() => {
                            logout();
                            navigate("/");
                        }}
                    >
                        <ListItemIcon>
                            <LogoutIcon />
                        </ListItemIcon>
                        <ListItemText primary="Logout" />
                    </ListItemButton>
                </ListItem>
            </List>
        </div>
    );

    return (
        <Box sx={{ display: "flex" }}>
            <CssBaseline />

            <AppBar
                position="fixed"
                sx={{
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    ml: { md: `${drawerWidth}px` },
                    zIndex: (theme) => theme.zIndex.drawer + 1
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { md: "none" } }}
                    >
                        <MenuIcon />
                    </IconButton>

                    <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                        {menuItems.find((item) => item.path === location.pathname)?.text ||
                            "Student Management System"}
                    </Typography>

                    <IconButton
                        color="inherit"
                        onClick={toggleDarkMode}
                        sx={{ mr: 1 }}
                        aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                    >
                        {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Box
                component="nav"
                sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
            >
                <Drawer
                    variant={isMobile ? "temporary" : "permanent"}
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true
                    }}
                    sx={{
                        "& .MuiDrawer-paper": {
                            boxSizing: "border-box",
                            width: drawerWidth
                        }
                    }}
                >
                    {drawer}
                </Drawer>
            </Box>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    mt: "64px"
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
};

export default MainLayout;
