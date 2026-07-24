import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Dashboard from "../pages/dashboard/Dashboard";

import StudentList from "../pages/students/StudentList";
import AddStudent from "../pages/students/AddStudent";
import EditStudent from "../pages/students/EditStudent";
import StudentDetails from "../pages/students/StudentDetails";
import CourseList from "../pages/courses/CourseList";
import AddCourse from "../pages/courses/AddCourse";
import EditCourse from "../pages/courses/EditCourse";
import CourseDetails from "../pages/courses/CourseDetails";

import EnrollmentList from "../pages/enrollments/EnrollmentList";
import AddEnrollment from "../pages/enrollments/AddEnrollment";
import EditEnrollment from "../pages/enrollments/EditEnrollment";
import EnrollmentDetails from "../pages/enrollments/EnrollmentDetails";

import Profile from "../pages/users/Profile";
import About from "../pages/About";

import ProtectedRoute from "./ProtectedRoute";

import MainLayout from "../layouts/MainLayout";

const AppRoutes = () => {
    return (
        <Routes>

            {/* Public Routes */}

            <Route path="/" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Protected Routes with MainLayout */}

            <Route
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/students" element={<StudentList />} />

                <Route path="/students/add" element={<AddStudent />} />

                <Route path="/students/edit/:id" element={<EditStudent />} />

                <Route path="/students/:id" element={<StudentDetails />} />

                <Route path="/courses" element={<CourseList />} />

                <Route path="/courses/add" element={<AddCourse />} />

                <Route path="/courses/edit/:id" element={<EditCourse />} />

                <Route path="/courses/:id" element={<CourseDetails />} />

                <Route path="/enrollments" element={<EnrollmentList />} />

                <Route path="/enrollments/add" element={<AddEnrollment />} />

                <Route path="/enrollments/edit/:id" element={<EditEnrollment />} />

                <Route path="/enrollments/:id" element={<EnrollmentDetails />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/about" element={<About />} />

            </Route>

        </Routes>
    );
};

export default AppRoutes;
