import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import CssBaseline from "@mui/material/CssBaseline";

import App from "./App";

import "./styles/global.css";

import { AuthProvider } from "./context/AuthContext";

import { ToastProvider } from "./context/ToastContext";

import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(
    document.getElementById("root")!
).render(

    <React.StrictMode>

        <BrowserRouter>

            <ToastProvider>

                <ThemeProvider>

                    <AuthProvider>

                        <CssBaseline/>

                        <App/>

                    </AuthProvider>

                </ThemeProvider>

            </ToastProvider>

        </BrowserRouter>

    </React.StrictMode>

);