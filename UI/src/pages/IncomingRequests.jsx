import React, { useState, useEffect } from 'react'
import { Table, Card, Button, Layout, Typography, Tag, Space } from 'antd'
import { ArrowLeftOutlined, EyeOutlined, ExperimentOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const { Header, Content } = Layout
const { Title } = Typography

const IncomingRequests = () => {
    const [requests, setRequests] = useState([])
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        fetchRequests()
    }, [])

    const fetchRequests = async () => {
        setLoading(true)
        try {
            const response = await api.get('/api/v1/rls_requests/incoming_requests')
            setRequests(response.data)
        } catch (error) {
            console.error('Error fetching requests:', error)
        } finally {
            setLoading(false)
        }
    }

    const columns = [
        {
            title: 'RLS Number',
            dataIndex: 'rls_number',
            key: 'rls_number',
        },
        {
            title: 'Part Number',
            dataIndex: ['part', 'part_number'],
            key: 'part_number',
        },
        {
            title: 'Part Name',
            dataIndex: ['part', 'part_name'],
            key: 'part_name',
        },
        {
            title: 'Raised By',
            dataIndex: ['raised_by', 'full_name'],
            key: 'raised_by',
        },
        {
            title: 'Raised Date',
            dataIndex: 'raised_date',
            key: 'raised_date',
            render: (date) => date ? new Date(date).toLocaleDateString() : '-'
        },
        {
            title: 'Status',
            dataIndex: 'disposition_status',
            key: 'status',
            render: (status) => {
                const statusMap = {
                    pending: { color: 'orange', text: 'Pending' },
                    accepted: { color: 'green', text: 'Accepted' },
                    rejected: { color: 'red', text: 'Rejected' }
                }
                const s = statusMap[status] || { color: 'default', text: 'Pending' }
                return <Tag color={s.color}>{s.text}</Tag>
            }
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button
                        icon={<EyeOutlined />}
                        onClick={() => navigate(`/view-request/${record.id}`)}
                    >
                        View
                    </Button>
                    <Button
                        type="primary"
                        icon={<ExperimentOutlined />}
                        onClick={() => navigate(`/laboratory-processing/${record.id}`)}
                    >
                        Process
                    </Button>
                </Space>
            )
        }
    ]

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ background: '#001529', display: 'flex', alignItems: 'center' }}>
                <Button
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate('/lab')}
                    style={{ marginRight: 16, color: 'white' }}
                >
                    Back
                </Button>
                <Title level={3} style={{ color: 'white', margin: 0 }}>Incoming Requests</Title>
            </Header>
            <Content style={{ padding: '24px', background: '#f0f2f5' }}>
                <Card>
                    <Table
                        columns={columns}
                        dataSource={requests}
                        loading={loading}
                        rowKey="id"
                        pagination={{ pageSize: 10 }}
                    />
                </Card>
            </Content>
        </Layout>
    )
}

export default IncomingRequests

