import React, { useState } from 'react'
import { Form, Input, Button, Card, Select, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Signup = () => {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { signup } = useAuth()

    const onFinish = async (values) => {
        setLoading(true)
        const result = await signup(values)
        setLoading(false)

        if (result.success) {
            message.success('Signup successful!')
            // Redirect based on department
            if (result.user.department === 'IQC') {
                navigate('/iqc')
            } else {
                navigate('/lab')
            }
        } else {
            message.error(Array.isArray(result.error) ? result.error.join(', ') : result.error)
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
                <h1 style={{ textAlign: 'center', marginBottom: 30 }}>RLS System Signup</h1>
                <Form
                    name="signup"
                    onFinish={onFinish}
                    layout="vertical"
                    autoComplete="off"
                >
                    <Form.Item
                        label="First Name"
                        name="first_name"
                        rules={[{ required: true, message: 'Please input your first name!' }]}
                    >
                        <Input size="large" />
                    </Form.Item>

                    <Form.Item
                        label="Last Name"
                        name="last_name"
                        rules={[{ required: true, message: 'Please input your last name!' }]}
                    >
                        <Input size="large" />
                    </Form.Item>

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

                    <Form.Item
                        label="Department"
                        name="department"
                        rules={[{ required: true, message: 'Please select your department!' }]}
                    >
                        <Select size="large">
                            <Select.Option value="IQC">IQC (Incoming Quality Control)</Select.Option>
                            <Select.Option value="Materials Laboratory">Materials Laboratory</Select.Option>
                        </Select>
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                            Sign Up
                        </Button>
                    </Form.Item>

                    <div style={{ textAlign: 'center', marginTop: 10 }}>
                        <a href="/login">Already have an account? Login</a>
                    </div>
                </Form>
            </Card>
        </div>
    )
}

export default Signup

