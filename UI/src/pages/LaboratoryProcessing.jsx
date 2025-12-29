import React, { useState, useEffect } from 'react'
import {
    Form, Input, Button, Card, Select, Radio, Layout, Typography,
    message, DatePicker, Space, Tag
} from 'antd'
import { ArrowLeftOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'
import dayjs from 'dayjs'

const { Header, Content } = Layout
const { Title } = Typography
const { TextArea } = Input

const LaboratoryProcessing = () => {
    const [form] = Form.useForm()
    const navigate = useNavigate()
    const { id } = useParams()
    const { user } = useAuth()
    const [loading, setLoading] = useState(false)
    const [request, setRequest] = useState(null)
    const [users, setUsers] = useState([])
    const [dispositionStatus, setDispositionStatus] = useState('pending')

    // Helper function to extract test data from request object
    const getSelectedTestsFromData = (requestData) => {
        if (!requestData) return ''
        const tests = []

        // Helper function to parse and format test with options
        const formatTestWithOptions = (testName, testOptionsJson) => {
            // If no options provided or empty, just return test name
            if (!testOptionsJson || testOptionsJson === 'null' || testOptionsJson === '[]' || testOptionsJson.trim() === '') {
                return testName
            }

            try {
                // Parse the JSON string
                const options = JSON.parse(testOptionsJson)

                // If options is an array with items, format it with options
                if (Array.isArray(options) && options.length > 0) {
                    return `${testName} (${options.join(', ')})`
                }
            } catch (e) {
                console.error('Error parsing test options:', e, testOptionsJson)
                // If parsing fails, just return the test name
            }

            // If test is selected but no valid options, return just the test name
            return testName
        }

        // Check each test type and add to list if selected
        if (requestData.hardness_test === true || requestData.hardness_test === 1) {
            tests.push(formatTestWithOptions('Hardness Test', requestData.hardness_test_options))
        }
        if (requestData.chemical_test === true || requestData.chemical_test === 1) {
            tests.push(formatTestWithOptions('Chemical Test', requestData.chemical_test_options))
        }
        if (requestData.microstructure === true || requestData.microstructure === 1) {
            tests.push(formatTestWithOptions('Microstructure', requestData.microstructure_options))
        }
        if (requestData.surface_treatment === true || requestData.surface_treatment === 1) {
            tests.push(formatTestWithOptions('Surface Treatment', requestData.surface_treatment_options))
        }
        if (requestData.plastics_rubber === true || requestData.plastics_rubber === 1) {
            tests.push(formatTestWithOptions('Plastics / Rubber', requestData.plastics_rubber_options))
        }
        if (requestData.others === true || requestData.others === 1) {
            tests.push(formatTestWithOptions('Others', requestData.others_options))
        }

        // If no tests selected, return a message
        if (tests.length === 0) {
            return 'No tests selected'
        }

        return tests.join(', ')
    }

    const fetchRequest = async () => {
        if (!id) {
            console.error('No ID provided')
            return
        }

        try {
            console.log('Fetching request with ID:', id)
            const response = await api.get(`/api/v1/rls_requests/${id}`)
            console.log('Request data received:', response.data)
            setRequest(response.data)

            // Calculate parameters to test
            const parametersToTest = getSelectedTestsFromData(response.data)
            console.log('Parameters to test:', parametersToTest)

            form.setFieldsValue({
                request_received_by_id: user?.id,
                request_received_date: dayjs(),
                assigned_to: user?.full_name,
                request_verified_by_id: user?.id,
                disposition_status: response.data.disposition_status || 'pending',
                reported_in: response.data.reported_in,
                sample_disposition: response.data.sample_disposition,
                parameters_to_test: parametersToTest
            })
            setDispositionStatus(response.data.disposition_status || 'pending')
        } catch (error) {
            console.error('Error fetching request:', error)
            message.error('Failed to fetch request: ' + (error.response?.data?.error || error.message))
            navigate('/incoming-requests')
        }
    }

    const fetchUsers = async () => {
        try {
            console.log('Fetching users...')
            const response = await api.get('/api/v1/users')
            // Filter to only show Materials Laboratory users
            const labUsers = response.data.filter(u => u.department === 'Materials Laboratory')
            console.log('Lab users fetched:', labUsers)
            setUsers(labUsers)
        } catch (error) {
            console.error('Error fetching users:', error)
        }
    }

    useEffect(() => {
        if (id) {
            fetchRequest()
            fetchUsers()
        } else {
            console.error('No ID in URL params')
        }
    }, [id])

    const onFinish = async (values) => {
        setLoading(true)

        const requestData = {
            request_received_by_id: values.request_received_by_id,
            request_received_date: values.request_received_date?.toISOString(),
            nabl_scope_covered: values.nabl_scope_covered === 'yes',
            test_feasibility: values.test_feasibility === 'yes',
            parameters_to_test: values.parameters_to_test || getSelectedTests(),
            assigned_to: values.assigned_to,
            remarks_assigned_to: values.remarks_assigned_to,
            request_verified_by_id: values.request_verified_by_id,
            observation: values.observation,
            disposition_status: values.disposition_status,
            tested_by_id: values.tested_by_id,
            approved_by_id: values.approved_by_id,
            reported_in: values.reported_in,
            sample_disposition: values.sample_disposition
        }

        try {
            await api.patch(`/api/v1/rls_requests/${id}/update_lab_section`, { rls_request: requestData })
            message.success('Laboratory processing updated successfully!')
            navigate('/incoming-requests')
        } catch (error) {
            message.error(error.response?.data?.errors?.join(', ') || 'Failed to update request')
        } finally {
            setLoading(false)
        }
    }

    const getSelectedTests = () => {
        if (!request) return ''
        const tests = []

        // Helper function to parse and format test with options
        // API returns options as JSON strings like "[\"Vickers\"]"
        const formatTestWithOptions = (testName, testOptionsJson) => {
            // If no options provided or empty, just return test name
            if (!testOptionsJson || testOptionsJson === 'null' || testOptionsJson === '[]' || testOptionsJson.trim() === '') {
                return testName
            }

            try {
                // Parse the JSON string
                const options = JSON.parse(testOptionsJson)

                // If options is an array with items, format it with options
                if (Array.isArray(options) && options.length > 0) {
                    return `${testName} (${options.join(', ')})`
                }
            } catch (e) {
                console.error('Error parsing test options:', e, testOptionsJson)
                // If parsing fails, just return the test name
            }

            // If test is selected but no valid options, return just the test name
            return testName
        }

        // Check each test type and add to list if selected
        // Only include tests that are actually selected (true or 1)
        if (request.hardness_test === true || request.hardness_test === 1) {
            tests.push(formatTestWithOptions('Hardness Test', request.hardness_test_options))
        }
        if (request.chemical_test === true || request.chemical_test === 1) {
            tests.push(formatTestWithOptions('Chemical Test', request.chemical_test_options))
        }
        if (request.microstructure === true || request.microstructure === 1) {
            tests.push(formatTestWithOptions('Microstructure', request.microstructure_options))
        }
        if (request.surface_treatment === true || request.surface_treatment === 1) {
            tests.push(formatTestWithOptions('Surface Treatment', request.surface_treatment_options))
        }
        if (request.plastics_rubber === true || request.plastics_rubber === 1) {
            tests.push(formatTestWithOptions('Plastics / Rubber', request.plastics_rubber_options))
        }
        if (request.others === true || request.others === 1) {
            tests.push(formatTestWithOptions('Others', request.others_options))
        }

        // If no tests selected, return a message
        if (tests.length === 0) {
            return 'No tests selected'
        }

        return tests.join(', ')
    }

    if (!request) {
        return <div>Loading...</div>
    }

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ background: '#001529', display: 'flex', alignItems: 'center' }}>
                <Button
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate('/incoming-requests')}
                    style={{ marginRight: 16, color: 'white' }}
                >
                    Back
                </Button>
                <Title level={3} style={{ color: 'white', margin: 0 }}>
                    Laboratory Processing - {request.rls_number}
                </Title>
            </Header>
            <Content style={{ padding: '24px', background: '#f0f2f5' }}>
                <Card style={{ maxWidth: 1200, margin: '0 auto', marginBottom: 16 }}>
                    <Title level={4}>IQC Request Details (Read-Only)</Title>
                    <Space direction="vertical" style={{ width: '100%' }}>
                        <p><strong>RLS Number:</strong> {request.rls_number}</p>
                        <p><strong>Part Number:</strong> {request.part?.part_number}</p>
                        <p><strong>Part Name:</strong> {request.part?.part_name}</p>
                        <p><strong>Raised By:</strong> {request.raised_by?.full_name}</p>
                        <p><strong>Raised Date:</strong> {request.raised_date ? new Date(request.raised_date).toLocaleDateString() : '-'}</p>
                        <p><strong>Specification:</strong> {request.specification}</p>
                        <p><strong>Quantity:</strong> {request.quantity}</p>
                    </Space>
                </Card>

                <Card style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <Title level={4}>Laboratory Processing Section</Title>
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                    >
                        <Form.Item
                            label="Request Received By"
                            name="request_received_by_id"
                            rules={[{ required: true, message: 'Please select a user!' }]}
                        >
                            <Select placeholder="Select Materials Laboratory user">
                                {users.filter(u => u.department === 'Materials Laboratory').map(u => (
                                    <Select.Option key={u.id} value={u.id}>{u.full_name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item
                            label="Date & Time"
                            name="request_received_date"
                        >
                            <DatePicker showTime style={{ width: '100%' }} disabled />
                        </Form.Item>

                        <Form.Item
                            label="NABL Scope Covered"
                            name="nabl_scope_covered"
                            rules={[{ required: true }]}
                        >
                            <Radio.Group>
                                <Radio value="yes">Yes</Radio>
                                <Radio value="no">No</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item
                            label="Test Feasibility"
                            name="test_feasibility"
                            rules={[{ required: true }]}
                        >
                            <Radio.Group>
                                <Radio value="yes">Yes</Radio>
                                <Radio value="no">No</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item label="Parameters to Test" name="parameters_to_test">
                            <TextArea rows={3} disabled />
                        </Form.Item>

                        <Form.Item label="Assigned To" name="assigned_to">
                            <Input />
                        </Form.Item>

                        <Form.Item label="Remarks / Assigned To" name="remarks_assigned_to">
                            <TextArea rows={3} />
                        </Form.Item>

                        <Form.Item
                            label="Request Verified By"
                            name="request_verified_by_id"
                            rules={[{ required: true }]}
                        >
                            <Select placeholder="Select Materials Laboratory user">
                                {users.filter(u => u.department === 'Materials Laboratory').map(u => (
                                    <Select.Option key={u.id} value={u.id}>{u.full_name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item label="Observation" name="observation">
                            <TextArea rows={5} />
                        </Form.Item>

                        <Form.Item
                            label="Disposition Status"
                            name="disposition_status"
                            rules={[{ required: true }]}
                        >
                            <Radio.Group onChange={(e) => setDispositionStatus(e.target.value)}>
                                <Radio value="pending">Pending</Radio>
                                <Radio value="accepted">
                                    Accepted {dispositionStatus === 'accepted' && <CheckCircleOutlined style={{ color: 'green' }} />}
                                </Radio>
                                <Radio value="rejected">
                                    Rejected {dispositionStatus === 'rejected' && <CloseCircleOutlined style={{ color: 'red' }} />}
                                </Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item label="Tested By" name="tested_by_id">
                            <Select placeholder="Select Materials Laboratory user">
                                <Select.Option value={null}>Select User</Select.Option>
                                {users.filter(u => u.department === 'Materials Laboratory').map(u => (
                                    <Select.Option key={u.id} value={u.id}>{u.full_name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item label="Approved By" name="approved_by_id">
                            <Select placeholder="Select Materials Laboratory user">
                                <Select.Option value={null}>Select User</Select.Option>
                                {users.filter(u => u.department === 'Materials Laboratory').map(u => (
                                    <Select.Option key={u.id} value={u.id}>{u.full_name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item label="Reported In" name="reported_in">
                            <Radio.Group>
                                <Radio value="sap">SAP</Radio>
                                <Radio value="report">Report</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item label="Sample Disposition" name="sample_disposition">
                            <Radio.Group>
                                <Radio value="scrap">Scrap</Radio>
                                <Radio value="returned">Returned</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <div style={{ marginTop: 24, padding: 16, background: '#f0f0f0', borderRadius: 4 }}>
                            <strong>Decision rule as per ILAC G8</strong>
                        </div>

                        <Form.Item style={{ marginTop: 24 }}>
                            <Button type="primary" htmlType="submit" size="large" loading={loading} block>
                                Save Laboratory Processing
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>
            </Content>
        </Layout>
    )
}

export default LaboratoryProcessing

