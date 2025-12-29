import React, { useState, useEffect } from 'react'
import {
    Form, Input, Button, Card, Select, Radio, Checkbox, Space,
    Layout, Typography, message, DatePicker, AutoComplete
} from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

const { Header, Content } = Layout
const { Title } = Typography
const { TextArea } = Input

const CreateRequest = () => {
    const [form] = Form.useForm()
    const navigate = useNavigate()
    const { user } = useAuth()
    const [loading, setLoading] = useState(false)
    const [parts, setParts] = useState([])
    const [selectedPart, setSelectedPart] = useState(null)
    const [supplierOption, setSupplierOption] = useState(null)
    const [selectedTests, setSelectedTests] = useState([])
    const [expandedTests, setExpandedTests] = useState({})
    const [testOptions, setTestOptions] = useState({})
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const response = await api.get('/api/v1/users')
            setUsers(response.data)
        } catch (error) {
            console.error('Error fetching users:', error)
        }
    }

    const handlePartSearch = async (value) => {
        if (value) {
            try {
                const response = await api.get(`/api/v1/parts?q=${value}`)
                setParts(response.data)
            } catch (error) {
                console.error('Error fetching parts:', error)
            }
        }
    }

    const handlePartSelect = (value, option) => {
        const part = parts.find(p => p.part_number === value)
        if (part) {
            setSelectedPart(part)
            form.setFieldsValue({ part_name: part.part_name })
        }
    }

    const handleTestSelection = (test, checked) => {
        if (checked) {
            setSelectedTests([...selectedTests, test])
        } else {
            setSelectedTests(selectedTests.filter(t => t !== test))
            setExpandedTests({ ...expandedTests, [test]: false })
            setTestOptions({ ...testOptions, [test]: [] })
        }
    }

    const expandTests = () => {
        const newExpanded = {}
        selectedTests.forEach(test => {
            newExpanded[test] = true
        })
        setExpandedTests(newExpanded)
    }

    const handleTestOptionsChange = (test, options) => {
        setTestOptions({ ...testOptions, [test]: options })
    }

    const confirmTestOptions = (test) => {
        setExpandedTests({ ...expandedTests, [test]: false })
    }

    const getTestSubOptions = (test) => {
        // These would typically come from the backend
        const options = {
            hardness_test: ['Rockwell', 'Brinell', 'Vickers', 'Knoop'],
            chemical_test: ['Composition', 'Carbon Content', 'Alloy Analysis'],
            microstructure: ['Grain Size', 'Phase Analysis', 'Inclusion Rating'],
            surface_treatment: ['Coating Thickness', 'Surface Hardness', 'Adhesion Test'],
            plastics_rubber: ['Tensile Strength', 'Elongation', 'Hardness', 'Aging Test'],
            others: ['Custom Test 1', 'Custom Test 2', 'Custom Test 3']
        }
        return options[test] || []
    }

    const onFinish = async (values) => {
        setLoading(true)

        const requestData = {
            part_id: selectedPart?.id,
            supplier_option: supplierOption === 'yes',
            tier_1: values.tier_1,
            tier_2: values.tier_2,
            supplier_details: values.supplier_details,
            specification: values.specification,
            quantity: values.quantity,
            remarks: values.remarks,
            hardness_test: selectedTests.includes('hardness_test'),
            chemical_test: selectedTests.includes('chemical_test'),
            microstructure: selectedTests.includes('microstructure'),
            surface_treatment: selectedTests.includes('surface_treatment'),
            plastics_rubber: selectedTests.includes('plastics_rubber'),
            others: selectedTests.includes('others'),
            hardness_test_options: JSON.stringify(testOptions.hardness_test || []),
            chemical_test_options: JSON.stringify(testOptions.chemical_test || []),
            microstructure_options: JSON.stringify(testOptions.microstructure || []),
            surface_treatment_options: JSON.stringify(testOptions.surface_treatment || []),
            plastics_rubber_options: JSON.stringify(testOptions.plastics_rubber || []),
            others_options: JSON.stringify(testOptions.others || []),
            statement_of_conformity_required: values.statement_of_conformity_required === 'yes',
            decision_rule: values.decision_rule,
            sample_retention: values.sample_retention,
            test_report: values.test_report
        }

        try {
            const response = await api.post('/api/v1/rls_requests', { rls_request: requestData })
            message.success('RLS Request created successfully!')
            navigate('/my-requests')
        } catch (error) {
            message.error(error.response?.data?.errors?.join(', ') || 'Failed to create request')
        } finally {
            setLoading(false)
        }
    }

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
                <Title level={3} style={{ color: 'white', margin: 0 }}>Create RLS Request</Title>
            </Header>
            <Content style={{ padding: '24px', background: '#f0f2f5' }}>
                <Card style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        initialValues={{
                            raised_date: dayjs(),
                            quantity: 1,
                            decision_rule: 'rule_1',
                            sample_retention: 'return',
                            test_report: 'by_sap'
                        }}
                    >
                        {/* Header Section */}
                        <Card title="Header Section" style={{ marginBottom: 16 }}>
                            <Form.Item label="RLS Number (Sample ID)" name="rls_number">
                                <Input disabled placeholder="Auto-generated on submission" />
                            </Form.Item>
                            <Form.Item label="Raised Date" name="raised_date">
                                <DatePicker disabled style={{ width: '100%' }} />
                            </Form.Item>
                        </Card>

                        {/* Part Details */}
                        <Card title="Part Details" style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="Part Number"
                                name="part_number"
                                rules={[{ required: true, message: 'Please select a part number!' }]}
                            >
                                <AutoComplete
                                    options={parts.map(p => ({ value: p.part_number, label: p.part_number }))}
                                    onSearch={handlePartSearch}
                                    onSelect={handlePartSelect}
                                    placeholder="Type to search part numbers"
                                    filterOption={false}
                                />
                            </Form.Item>
                            <Form.Item label="Part Name" name="part_name">
                                <Input disabled />
                            </Form.Item>
                        </Card>

                        {/* Supplier Details */}
                        <Card title="Supplier Details" style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="Supplier Option"
                                name="supplier_option"
                                rules={[{ required: true, message: 'Please select an option!' }]}
                            >
                                <Radio.Group onChange={(e) => setSupplierOption(e.target.value)}>
                                    <Radio value="yes">Yes</Radio>
                                    <Radio value="no">No</Radio>
                                </Radio.Group>
                            </Form.Item>

                            {supplierOption === 'yes' && (
                                <>
                                    <Form.Item label="Tier 1" name="tier_1">
                                        <Input />
                                    </Form.Item>
                                    <Form.Item label="Tier 2" name="tier_2">
                                        <Input />
                                    </Form.Item>
                                </>
                            )}

                            {supplierOption === 'no' && (
                                <Form.Item label="Supplier Details" name="supplier_details">
                                    <TextArea rows={3} />
                                </Form.Item>
                            )}
                        </Card>

                        {/* Sample Details */}
                        <Card title="Sample Details" style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="Specification"
                                name="specification"
                                rules={[{ required: true, message: 'Please enter specification!' }]}
                            >
                                <TextArea rows={3} />
                            </Form.Item>
                            <Form.Item
                                label="Quantity"
                                name="quantity"
                                rules={[{ required: true, message: 'Please select quantity!' }]}
                            >
                                <Select>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                        <Select.Option key={num} value={num}>{num}</Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            <Form.Item label="Remarks" name="remarks">
                                <TextArea rows={3} />
                            </Form.Item>
                        </Card>

                        {/* Request for Analysis */}
                        <Card title="Request for Analysis" style={{ marginBottom: 16 }}>
                            <Form.Item label="Select Tests">
                                <Checkbox.Group>
                                    <Space direction="vertical">
                                        {['hardness_test', 'chemical_test', 'microstructure', 'surface_treatment', 'plastics_rubber', 'others'].map(test => (
                                            <div key={test}>
                                                <Checkbox
                                                    value={test}
                                                    onChange={(e) => handleTestSelection(test, e.target.checked)}
                                                >
                                                    {test.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                </Checkbox>
                                                {expandedTests[test] && (
                                                    <div style={{ marginLeft: 24, marginTop: 8 }}>
                                                        <Checkbox.Group
                                                            options={getTestSubOptions(test).map(opt => ({ label: opt, value: opt }))}
                                                            onChange={(options) => handleTestOptionsChange(test, options)}
                                                            value={testOptions[test] || []}
                                                        />
                                                        <Button
                                                            type="link"
                                                            size="small"
                                                            onClick={() => confirmTestOptions(test)}
                                                            style={{ marginTop: 8 }}
                                                        >
                                                            OK
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </Space>
                                </Checkbox.Group>
                            </Form.Item>
                            {selectedTests.length > 0 && (
                                <Button type="primary" onClick={expandTests} style={{ marginTop: 16 }}>
                                    Expand Selected Tests
                                </Button>
                            )}
                        </Card>

                        {/* Additional IQC Options */}
                        <Card title="Additional IQC Options" style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="Statement of Conformity Required"
                                name="statement_of_conformity_required"
                                rules={[{ required: true }]}
                            >
                                <Radio.Group>
                                    <Radio value="yes">Yes</Radio>
                                    <Radio value="no">No</Radio>
                                </Radio.Group>
                            </Form.Item>
                            <Form.Item
                                label="Decision Rule"
                                name="decision_rule"
                                rules={[{ required: true }]}
                            >
                                <Radio.Group>
                                    <Radio value="rule_1">Rule 1</Radio>
                                    <Radio value="rule_2">Rule 2</Radio>
                                </Radio.Group>
                            </Form.Item>
                            <Form.Item
                                label="Sample Retention"
                                name="sample_retention"
                                rules={[{ required: true }]}
                            >
                                <Radio.Group>
                                    <Radio value="return">Return</Radio>
                                    <Radio value="scrap">Scrap</Radio>
                                </Radio.Group>
                            </Form.Item>
                            <Form.Item
                                label="Test Report"
                                name="test_report"
                                rules={[{ required: true }]}
                            >
                                <Radio.Group>
                                    <Radio value="by_sap">By SAP</Radio>
                                    <Radio value="separate_report">Separate Report</Radio>
                                </Radio.Group>
                            </Form.Item>
                        </Card>

                        {/* IQC Submission Details */}
                        <Card title="IQC Submission Details" style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="Raised By"
                                name="raised_by"
                                initialValue={user?.id}
                            >
                                <Select disabled>
                                    <Select.Option value={user?.id}>{user?.full_name}</Select.Option>
                                </Select>
                            </Form.Item>
                            <Form.Item label="Department" name="department" initialValue="IQC">
                                <Input disabled />
                            </Form.Item>
                            <Form.Item label="Signature" name="signature" initialValue={user?.full_name}>
                                <Input disabled />
                            </Form.Item>
                        </Card>

                        <Form.Item>
                            <Button type="primary" htmlType="submit" size="large" loading={loading} block>
                                Submit Request
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>
            </Content>
        </Layout>
    )
}

export default CreateRequest

