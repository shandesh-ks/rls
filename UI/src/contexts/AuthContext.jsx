import React, { createContext, useState, useEffect, useContext } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('token')
        const userData = localStorage.getItem('user')

        if (token && userData) {
            try {
                setUser(JSON.parse(userData))
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`
            } catch (error) {
                localStorage.removeItem('token')
                localStorage.removeItem('user')
            }
        }
        setLoading(false)
    }, [])

    const login = async (email, password) => {
        try {
            const response = await api.post('/api/v1/auth/login', { email, password })
            const { user, token } = response.data

            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(user))
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`
            setUser(user)

            return { success: true, user }
        } catch (error) {
            return { success: false, error: error.response?.data?.error || 'Login failed' }
        }
    }

    const signup = async (userData) => {
        try {
            const response = await api.post('/api/v1/auth/signup', { user: userData })
            const { user, token } = response.data

            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(user))
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`
            setUser(user)

            return { success: true, user }
        } catch (error) {
            return { success: false, error: error.response?.data?.errors || 'Signup failed' }
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        delete api.defaults.headers.common['Authorization']
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

