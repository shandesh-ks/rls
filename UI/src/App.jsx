import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import IQCDashboard from './pages/IQCDashboard'
import LabDashboard from './pages/LabDashboard'
import CreateRequest from './pages/CreateRequest'
import MyRequests from './pages/MyRequests'
import IncomingRequests from './pages/IncomingRequests'
import LaboratoryProcessing from './pages/LaboratoryProcessing'
import CompletedRequests from './pages/CompletedRequests'
import ViewRequest from './pages/ViewRequest'

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route
                        path="/iqc"
                        element={
                            <PrivateRoute>
                                <IQCDashboard />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/lab"
                        element={
                            <PrivateRoute>
                                <LabDashboard />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/create-request"
                        element={
                            <PrivateRoute requiredDepartment="IQC">
                                <CreateRequest />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/my-requests"
                        element={
                            <PrivateRoute requiredDepartment="IQC">
                                <MyRequests />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/incoming-requests"
                        element={
                            <PrivateRoute requiredDepartment="Materials Laboratory">
                                <IncomingRequests />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/laboratory-processing/:id"
                        element={
                            <PrivateRoute requiredDepartment="Materials Laboratory">
                                <LaboratoryProcessing />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/completed-requests"
                        element={
                            <PrivateRoute requiredDepartment="Materials Laboratory">
                                <CompletedRequests />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/view-request/:id"
                        element={
                            <PrivateRoute>
                                <ViewRequest />
                            </PrivateRoute>
                        }
                    />
                    <Route path="/" element={<Navigate to="/login" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    )
}

export default App

