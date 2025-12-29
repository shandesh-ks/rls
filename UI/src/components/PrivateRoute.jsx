import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Spin } from 'antd'

const PrivateRoute = ({ children, requiredDepartment }) => {
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <Spin size="large" />
            </div>
        )
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (requiredDepartment && user.department !== requiredDepartment) {
        // Redirect based on user's department
        if (user.department === 'IQC') {
            return <Navigate to="/iqc" replace />
        } else {
            return <Navigate to="/lab" replace />
        }
    }

    return children
}

export default PrivateRoute

