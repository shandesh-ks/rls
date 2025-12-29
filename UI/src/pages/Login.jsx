import React, { useState } from 'react'
import { Form, Input, Button, Card, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Login = () => {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { login } = useAuth()

    const onFinish = async (values) => {
        setLoading(true)
        const result = await login(values.email, values.password)
        setLoading(false)

        if (result.success) {
            message.success('Login successful!')
            // Redirect based on department
            if (result.user.department === 'IQC') {
                navigate('/iqc')
            } else {
                navigate('/lab')
            }
        } else {
            message.error(result.error || 'Login failed')
        }
    }

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}>
            <Card style={{ width: 400, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h1 style={{ textAlign: 'center', marginBottom: 30 }}>RLS System Login</h1>
                <Form
                    name="login"
                    onFinish={onFinish}
                    layout="vertical"
                    autoComplete="off"
                >
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Please input your email!' },
                            { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                    >
                        <Input size="large" />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password size="large" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                            Login
                        </Button>
                    </Form.Item>

                    <div style={{ textAlign: 'center', marginTop: 10 }}>
                        <a href="/signup">Don't have an account? Sign up</a>
                    </div>
                </Form>
            </Card>
        </div>
    )
}

export default Login

