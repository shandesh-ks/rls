import React, { useState, useEffect } from 'react'
import { Table, Card, Input, Button, Layout, Typography, Tag, Space } from 'antd'
import { ArrowLeftOutlined, SearchOutlined, EyeOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const { Header, Content } = Layout
const { Title } = Typography

const MyRequests = () => {
    const [requests, setRequests] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        fetchRequests()
    }, [])

    const fetchRequests = async () => {
        setLoading(true)
        try {
            const response = await api.get('/api/v1/rls_requests/my_requests')
            setRequests(response.data)
        } catch (error) {
            console.error('Error fetching requests:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = async () => {
        if (searchTerm) {
            setLoading(true)
            try {
                const response = await api.get(`/api/v1/rls_requests/search?rls_number=${searchTerm}`)
                if (response.data) {
                    setRequests([response.data])
                } else {
                    setRequests([])
                }
            } catch (error) {
                setRequests([])
            } finally {
                setLoading(false)
            }
        } else {
            fetchRequests()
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
                const s = statusMap[status] || { color: 'default', text: 'Unknown' }
                return <Tag color={s.color}>{s.text}</Tag>
            }
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Button
                    icon={<EyeOutlined />}
                    onClick={() => navigate(`/view-request/${record.id}`)}
                >
                    View
                </Button>
            )
        }
    ]

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ background: '#001529', display: 'flex', alignItems: 'center' }}>
                <Button
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate('/iqc')}
                    style={{ marginRight: 16, color: 'white' }}
                >
                    Back
                </Button>
                <Title level={3} style={{ color: 'white', margin: 0 }}>My Requests</Title>
            </Header>
            <Content style={{ padding: '24px', background: '#f0f2f5' }}>
                <Card>
                    <Space style={{ marginBottom: 16, width: '100%' }} direction="vertical">
                        <Space>
                            <Input
                                placeholder="Search by RLS Number"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onPressEnter={handleSearch}
                                style={{ width: 300 }}
                            />
                            <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
                                Search
                            </Button>
                            <Button onClick={() => { setSearchTerm(''); fetchRequests(); }}>
                                Clear
                            </Button>
                        </Space>
                    </Space>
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

export default MyRequests

