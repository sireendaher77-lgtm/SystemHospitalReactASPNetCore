import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/dashboard/Dashboard";

import Patients from "./pages/patients/Patients";
import PatientDetails from "./pages/patients/PatientDetails";

import Doctors from "./pages/doctors/Doctors";
import Appointments from "./pages/appointments/Appointments";

import Departments from "./pages/departments/Departments";
import Bills from "./pages/bills/Bills";
import Prescriptions from "./pages/prescriptions/Prescriptions";

import ProtectedRoute from "./auth/ProtectedRoute";

import MainLayout from "./components/layout/MainLayout";

function App() {

    return (

        <Routes>


            <Route path="/" element={<Home />} />


            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Dashboard />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />


            <Route
                path="/patients"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Patients />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/patients/:id"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <PatientDetails />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />


            <Route
                path="/doctors"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Doctors />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/appointments"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Appointments />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/departments"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Departments />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/bills"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Bills />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/prescriptions"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Prescriptions />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

        </Routes>

    );
}

export default App;