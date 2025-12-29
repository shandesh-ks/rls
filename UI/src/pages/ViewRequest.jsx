import React, { useState, useEffect } from 'react'
import { Card, Layout, Typography, Descriptions, Tag, Button, Space, Divider } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

const { Header, Content } = Layout
const { Title } = Typography

const ViewRequest = () => {
    const [request, setRequest] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()
    const { id } = useParams()
    const { user } = useAuth()

    useEffect(() => {
        fetchRequest()
    }, [id])

    const fetchRequest = async () => {
        try {
            const response = await api.get(`/api/v1/rls_requests/${id}`)
            setRequest(response.data)
        } catch (error) {
            console.error('Error fetching request:', error)
        } finally {
            setLoading(false)
        }
    }

    const getStatusTag = (status) => {
        const statusMap = {
            pending: { color: 'orange', text: 'Pending' },
            accepted: { color: 'green', text: 'Accepted' },
            rejected: { color: 'red', text: 'Rejected' }
        }
        const s = statusMap[status] || { color: 'default', text: 'Unknown' }
        return <Tag color={s.color}>{s.text}</Tag>
    }

    if (loading || !request) {
        return <div>Loading...</div>
    }

    const selectedTests = []
    if (request.hardness_test) selectedTests.push('Hardness Test')
    if (request.chemical_test) selectedTests.push('Chemical Test')
    if (request.microstructure) selectedTests.push('Microstructure')
    if (request.surface_treatment) selectedTests.push('Surface Treatment')
    if (request.plastics_rubber) selectedTests.push('Plastics / Rubber')
    if (request.others) selectedTests.push('Others')

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ background: '#001529', display: 'flex', alignItems: 'center' }}>
                <Button
                    icon={<ArrowLeftOutlined />}
                    onClick={() => {
                        if (user?.department === 'IQC') {
                            navigate('/my-requests')
                        } else {
                            navigate('/incoming-requests')
                        }
                    }}
                    style={{ marginRight: 16, color: 'white' }}
                >
                    Back
                </Button>
                <Title level={3} style={{ color: 'white', margin: 0 }}>
                    View RLS Request - {request.rls_number}
                </Title>
            </Header>
            <Content style={{ padding: '24px', background: '#f0f2f5' }}>
                <Card style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <Title level={4}>Header Section</Title>
                    <Descriptions bordered column={2}>
                        <Descriptions.Item label="RLS Number">{request.rls_number}</Descriptions.Item>
                        <Descriptions.Item label="Raised Date">
                            {request.raised_date ? new Date(request.raised_date).toLocaleDateString() : '-'}
                        </Descriptions.Item>
                    </Descriptions>

                    <Divider />

                    <Title level={4}>Part Details</Title>
                    <Descriptions bordered column={2}>
                        <Descriptions.Item label="Part Number">{request.part?.part_number || '-'}</Descriptions.Item>
                        <Descriptions.Item label="Part Name">{request.part?.part_name || '-'}</Descriptions.Item>
                    </Descriptions>

                    <Divider />

                    <Title level={4}>Supplier Details</Title>
                    <Descriptions bordered column={2}>
                        <Descriptions.Item label="Supplier Option">
                            {request.supplier_option ? 'Yes' : 'No'}
                        </Descriptions.Item>
                        {request.supplier_option ? (
                            <>
                                <Descriptions.Item label="Tier 1">{request.tier_1 || '-'}</Descriptions.Item>
                                <Descriptions.Item label="Tier 2">{request.tier_2 || '-'}</Descriptions.Item>
                            </>
                        ) : (
                            <Descriptions.Item label="Supplier Details">{request.supplier_details || '-'}</Descriptions.Item>
                        )}
                    </Descriptions>

                    <Divider />

                    <Title level={4}>Sample Details</Title>
                    <Descriptions bordered column={2}>
                        <Descriptions.Item label="Specification" span={2}>{request.specification || '-'}</Descriptions.Item>
                        <Descriptions.Item label="Quantity">{request.quantity || '-'}</Descriptions.Item>
                        <Descriptions.Item label="Remarks" span={2}>{request.remarks || '-'}</Descriptions.Item>
                    </Descriptions>

                    <Divider />

                    <Title level={4}>Request for Analysis</Title>
                    <Descriptions bordered>
                        <Descriptions.Item label="Selected Tests">
                            {selectedTests.length > 0 ? selectedTests.join(', ') : 'None'}
                        </Descriptions.Item>
                    </Descriptions>

                    <Divider />

                    <Title level={4}>Additional IQC Options</Title>
                    <Descriptions bordered column={2}>
                        <Descriptions.Item label="Statement of Conformity Required">
                            {request.statement_of_conformity_required ? 'Yes' : 'No'}
                        </Descriptions.Item>
                        <Descriptions.Item label="Decision Rule">
                            {request.decision_rule === 'rule_1' ? 'Rule 1' : 'Rule 2'}
                        </Descriptions.Item>
                        <Descriptions.Item label="Sample Retention">
                            {request.sample_retention === 'return' ? 'Return' : 'Scrap'}
                        </Descriptions.Item>
                        <Descriptions.Item label="Test Report">
                            {request.test_report === 'by_sap' ? 'By SAP' : 'Separate Report'}
                        </Descriptions.Item>
                    </Descriptions>

                    <Divider />

                    <Title level={4}>IQC Submission Details</Title>
                    <Descriptions bordered column={2}>
                        <Descriptions.Item label="Raised By">{request.raised_by?.full_name || '-'}</Descriptions.Item>
                        <Descriptions.Item label="Department">{request.department || 'IQC'}</Descriptions.Item>
                        <Descriptions.Item label="Signature">{request.signature || '-'}</Descriptions.Item>
                        <Descriptions.Item label="Submitted At">
                            {request.submitted_at ? new Date(request.submitted_at).toLocaleString() : '-'}
                        </Descriptions.Item>
                    </Descriptions>

                    {request.request_received_by && (
                        <>
                            <Divider />
                            <Title level={4}>Laboratory Processing Section</Title>
                            <Descriptions bordered column={2}>
                                <Descriptions.Item label="Request Received By">
                                    {request.request_received_by?.full_name || '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Request Received Date">
                                    {request.request_received_date ? new Date(request.request_received_date).toLocaleString() : '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="NABL Scope Covered">
                                    {request.nabl_scope_covered ? 'Yes' : 'No'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Test Feasibility">
                                    {request.test_feasibility ? 'Yes' : 'No'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Parameters to Test" span={2}>
                                    {request.parameters_to_test || '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Assigned To">{request.assigned_to || '-'}</Descriptions.Item>
                                <Descriptions.Item label="Remarks / Assigned To" span={2}>
                                    {request.remarks_assigned_to || '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Request Verified By">
                                    {request.request_verified_by?.full_name || '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Disposition Status">
                                    {getStatusTag(request.disposition_status)}
                                </Descriptions.Item>
                                <Descriptions.Item label="Observation" span={2}>
                                    {request.observation || '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Tested By">
                                    {request.tested_by?.full_name || '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Approved By">
                                    {request.approved_by?.full_name || '-'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Reported In">
                                    {request.reported_in === 'sap' ? 'SAP' : 'Report'}
                                </Descriptions.Item>
                                <Descriptions.Item label="Sample Disposition">
                                    {request.sample_disposition === 'scrap' ? 'Scrap' : 'Returned'}
                                </Descriptions.Item>
                            </Descriptions>
                            <div style={{ marginTop: 24, padding: 16, background: '#f0f0f0', borderRadius: 4 }}>
                                <strong>Decision rule as per ILAC G8</strong>
                            </div>
                        </>
                    )}
                </Card>
            </Content>
        </Layout>
    )
}

export default ViewRequest

