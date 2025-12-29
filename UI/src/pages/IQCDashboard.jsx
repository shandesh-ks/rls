import React from 'react'
import { Card, Button, Layout, Typography, Space } from 'antd'
import { PlusOutlined, UnorderedListOutlined, LogoutOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const { Header, Content } = Layout
const { Title } = Typography

const IQCDashboard = () => {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ background: '#001529', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={3} style={{ color: 'white', margin: 0 }}>RLS System - IQC Dashboard</Title>
                <Space>
                    <span style={{ color: 'white' }}>Welcome, {user?.full_name}</span>
                    <Button type="primary" icon={<LogoutOutlined />} onClick={handleLogout}>
                        Logout
                    </Button>
                </Space>
            </Header>
            <Content style={{ padding: '50px', background: '#f0f2f5' }}>
                <div style={{ maxWidth: 800, margin: '0 auto' }}>
                    <Title level={2} style={{ textAlign: 'center', marginBottom: 50 }}>
                        IQC Department Dashboard
                    </Title>
                    <Space direction="vertical" size="large" style={{ width: '100%' }}>
                        <Card
                            hoverable
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate('/create-request')}
                        >
                            <Space size="large">
                                <PlusOutlined style={{ fontSize: 48, color: '#1890ff' }} />
                                <div>
                                    <Title level={4}>Create Request</Title>
                                    <p>Create a new RLS (Request for Laboratory Service) form</p>
                                </div>
                            </Space>
                        </Card>
                        <Card
                            hoverable
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate('/my-requests')}
                        >
                            <Space size="large">
                                <UnorderedListOutlined style={{ fontSize: 48, color: '#52c41a' }} />
                                <div>
                                    <Title level={4}>My Requests</Title>
                                    <p>View all your submitted RLS requests</p>
                                </div>
                            </Space>
                        </Card>
                    </Space>
                </div>
            </Content>
        </Layout>
    )
}

export default IQCDashboard

