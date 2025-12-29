import React from 'react'
import { Card, Button, Layout, Typography, Space } from 'antd'
import { InboxOutlined, ExperimentOutlined, CheckCircleOutlined, LogoutOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const { Header, Content } = Layout
const { Title } = Typography

const LabDashboard = () => {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ background: '#001529', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={3} style={{ color: 'white', margin: 0 }}>RLS System - Materials Laboratory Dashboard</Title>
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
                        Materials Laboratory Dashboard
                    </Title>
                    <Space direction="vertical" size="large" style={{ width: '100%' }}>
                        <Card
                            hoverable
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate('/incoming-requests')}
                        >
                            <Space size="large">
                                <InboxOutlined style={{ fontSize: 48, color: '#1890ff' }} />
                                <div>
                                    <Title level={4}>Incoming Requests</Title>
                                    <p>View and process new RLS requests from IQC</p>
                                </div>
                            </Space>
                        </Card>
                        <Card
                            hoverable
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate('/incoming-requests')}
                        >
                            <Space size="large">
                                <ExperimentOutlined style={{ fontSize: 48, color: '#faad14' }} />
                                <div>
                                    <Title level={4}>Laboratory Processing</Title>
                                    <p>Process and update RLS requests in the laboratory</p>
                                </div>
                            </Space>
                        </Card>
                        <Card
                            hoverable
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate('/completed-requests')}
                        >
                            <Space size="large">
                                <CheckCircleOutlined style={{ fontSize: 48, color: '#52c41a' }} />
                                <div>
                                    <Title level={4}>Completed Requests</Title>
                                    <p>View all completed RLS requests</p>
                                </div>
                            </Space>
                        </Card>
                    </Space>
                </div>
            </Content>
        </Layout>
    )
}

export default LabDashboard

