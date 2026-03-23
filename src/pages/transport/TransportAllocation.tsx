import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Card, Modal, Form, Select, InputNumber, Row, Col, App, Tooltip, Avatar, Statistic, Divider, Alert } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, Bus, User, Clock, Navigation, ChevronRight, ListOrdered, MapPin, UserPlus, Users, AlertCircle } from 'lucide-react';
import { mockAllocations, mockStudents, mockRoutes } from '../../services/mockData';
import { TransportAllocation as TransportAllocationType } from '../../types';

const TransportAllocation: React.FC = () => {
  const { message, modal } = App.useApp();
  const [allocations, setAllocations] = useState<TransportAllocationType[]>(mockAllocations);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAllocation, setSelectedAllocation] = useState<TransportAllocationType | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const columns = [
    { 
      title: 'Student Name', 
      dataIndex: 'studentName', 
      key: 'studentName', 
      width: 200,
      fixed: 'left' as const,
      render: (text: string) => <span className="font-medium">{text}</span>
    },
    { 
      title: 'Route', 
      key: 'route', 
      width: 180,
      render: (_: any, record: TransportAllocationType) => {
        const route = mockRoutes.find(r => r.id === record.routeId);
        return route ? `${route.routeName} (${route.routeNumber})` : 'N/A';
      }
    },
    { 
      title: 'Stop / Pickup Point', 
      key: 'stop', 
      width: 200,
      render: (_: any, record: TransportAllocationType) => {
        const route = mockRoutes.find(r => r.id === record.routeId);
        const stop = route?.stops.find(s => s.id === record.stopId);
        return stop ? stop.name : 'N/A';
      }
    },
    { 
      title: 'Pickup Time', 
      dataIndex: 'pickupTime', 
      key: 'pickupTime', 
      width: 120,
      render: (time: string) => (
        <Space size="small">
          <Clock size={14} className="text-blue-500" />
          <span>{time}</span>
        </Space>
      )
    },
    { 
      title: 'Monthly Fee', 
      dataIndex: 'fee', 
      key: 'fee', 
      width: 120,
      render: (val: number) => `Rs. ${val.toLocaleString()}`
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (_: any, record: TransportAllocationType) => (
        <Space size="middle">
          <Tooltip title="Edit Allocation">
            <Button 
              type="text" 
              size="small" 
              icon={<Edit size={16} className="text-gray-500" />} 
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Tooltip title="Remove Allocation">
            <Button 
              type="text" 
              size="small" 
              danger
              icon={<Trash2 size={16} />} 
              onClick={() => handleDelete(record.id)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const handleEdit = (allocation: TransportAllocationType) => {
    setSelectedAllocation(allocation);
    form.setFieldsValue(allocation);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to remove this student from transport?',
      content: 'This will cancel their transport subscription.',
      okText: 'Yes, Remove',
      okType: 'danger',
      onOk() {
        setAllocations(allocations.filter(a => a.id !== id));
        message.success('Allocation removed successfully');
      },
    });
  };

  const handleSaveAllocation = (values: any) => {
    const student = mockStudents.find(s => s.id === values.studentId);
    if (!student) return;

    if (selectedAllocation) {
      setAllocations(allocations.map(a => a.id === selectedAllocation.id ? { ...a, ...values } : a));
      message.success('Allocation updated successfully');
    } else {
      const newAllocation: TransportAllocationType = {
        id: Math.random().toString(36).substr(2, 9),
        ...values,
        studentName: student.name,
        status: 'Active'
      };
      setAllocations([...allocations, newAllocation]);
      message.success('Student allocated to transport route');
    }
    setIsModalOpen(false);
    setSelectedAllocation(null);
    form.resetFields();
  };

  const filteredAllocations = allocations.filter(a => 
    a.studentName.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Student Allocation</h2>
          <p className="text-gray-500">Assign students to bus routes and manage pickup/drop points</p>
        </div>
        <Space>
          <Button icon={<Download size={18} />}>Export List</Button>
          <Button 
            type="primary" 
            icon={<UserPlus size={18} />} 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2"
          >
            New Allocation
          </Button>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={8}>
          <Card className="shadow-sm border-0">
            <Statistic title="Total Enrolled" value={allocations.length} prefix={<Users size={20} className="mr-2 text-blue-500" />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="shadow-sm border-0">
            <Statistic title="Unassigned Students" value={15} prefix={<AlertCircle size={20} className="mr-2 text-orange-500" />} styles={{ content: { color: '#faad14' } }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="shadow-sm border-0">
            <Statistic title="Monthly Revenue" value={allocations.reduce((acc, a) => acc + a.fee, 0)} prefix={<span className="mr-2 text-green-500 font-bold">Rs.</span>} styles={{ content: { color: '#3f8600' } }} />
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            placeholder="Search by student name..."
            prefix={<Search size={18} className="text-gray-400" />}
            className="max-w-md"
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Space>
            <Select 
              placeholder="Filter by Route" 
              style={{ width: 180 }} 
              allowClear
              options={mockRoutes.map(r => ({ value: r.id, label: r.routeName }))}
            />
            <Button icon={<Filter size={18} />}>Filter</Button>
          </Space>
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredAllocations} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          className="border border-gray-100 rounded-lg overflow-hidden"
        />
      </Card>

      {/* Allocation Modal */}
      <Modal
        title={selectedAllocation ? "Edit Transport Allocation" : "Allocate Student to Transport"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedAllocation(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveAllocation}
          className="mt-4"
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="studentId" label="Select Student" rules={[{ required: true }]}>
                <Select 
                  showSearch
                  placeholder="Search student by name or admission no."
                  optionFilterProp="children"
                  options={mockStudents.map(s => ({ value: s.id, label: `${s.name} (Class ${s.class}-${s.section})` }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="routeId" label="Select Route" rules={[{ required: true }]}>
                <Select 
                  placeholder="Select route"
                  options={mockRoutes.map(r => ({ value: r.id, label: r.routeName }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="stopId" label="Select Stop" rules={[{ required: true }]}>
                <Select 
                  placeholder="Select stop"
                  options={[
                    { value: 's1', label: 'Campus Gate' },
                    { value: 's2', label: 'Green Park' },
                    { value: 's3', label: 'City Center' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="pickupTime" label="Pickup Time" rules={[{ required: true }]}>
                <Input placeholder="e.g. 07:15 AM" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="dropTime" label="Drop Time" rules={[{ required: true }]}>
                <Input placeholder="e.g. 03:30 PM" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="fee" label="Monthly Fee (Rs.)" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
            </Col>
          </Row>
          <Alert 
            message="Transport Policy" 
            description="Fee is calculated based on distance from school. Sibling discounts are applied automatically in the main fee module."
            type="info"
            showIcon
            className="mt-2"
          />
        </Form>
      </Modal>
    </div>
  );
};

export default TransportAllocation;
