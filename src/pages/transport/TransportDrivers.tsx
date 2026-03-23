import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Card, Modal, Form, Select, Row, Col, App, Tooltip, Avatar, Statistic, Divider, DatePicker } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, User, Phone, Mail, Calendar, Clock, ShieldCheck, FileText, UserPlus, Users, AlertCircle, Bus } from 'lucide-react';
import dayjs from 'dayjs';
import { mockDrivers, mockVehicles } from '../../services/mockData';
import { TransportDriver } from '../../types';

const TransportDrivers: React.FC = () => {
  const { message, modal } = App.useApp();
  const [drivers, setDrivers] = useState<TransportDriver[]>(mockDrivers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<TransportDriver | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const columns = [
    { 
      title: 'Driver Name', 
      dataIndex: 'name', 
      key: 'name', 
      width: 200,
      fixed: 'left' as const,
      render: (text: string, record: TransportDriver) => (
        <Space>
          <Avatar icon={<User size={16} />} className="bg-blue-100 text-blue-500" />
          <span className="font-medium">{text}</span>
        </Space>
      )
    },
    { 
      title: 'Phone', 
      dataIndex: 'phone', 
      key: 'phone', 
      width: 150,
      render: (text: string) => (
        <Space size="small">
          <Phone size={14} className="text-gray-400" />
          <span>{text}</span>
        </Space>
      )
    },
    { 
      title: 'License No.', 
      dataIndex: 'licenseNumber', 
      key: 'licenseNumber', 
      width: 180 
    },
    { 
      title: 'License Expiry', 
      dataIndex: 'licenseExpiry', 
      key: 'licenseExpiry', 
      width: 150,
      render: (date: string) => {
        const isExpiring = dayjs(date).isBefore(dayjs().add(30, 'day'));
        return <span className={isExpiring ? 'text-red-500 font-bold' : ''}>{date}</span>;
      }
    },
    { 
      title: 'Assigned Vehicle', 
      key: 'vehicle', 
      width: 180,
      render: (_: any, record: TransportDriver) => {
        const vehicle = mockVehicles.find(v => v.id === record.assignedVehicleId);
        return vehicle ? (
          <Tag color="blue" className="flex items-center gap-1 w-fit">
            <Bus size={12} /> {vehicle.vehicleNumber}
          </Tag>
        ) : <Tag>Not Assigned</Tag>;
      }
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Active' ? 'green' : status === 'On Leave' ? 'orange' : 'red'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (_: any, record: TransportDriver) => (
        <Space size="middle">
          <Tooltip title="Edit Driver">
            <Button 
              type="text" 
              size="small" 
              icon={<Edit size={16} className="text-gray-500" />} 
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Tooltip title="Delete">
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

  const handleEdit = (driver: TransportDriver) => {
    setSelectedDriver(driver);
    form.setFieldsValue({
      ...driver,
      licenseExpiry: dayjs(driver.licenseExpiry),
      joiningDate: dayjs(driver.joiningDate)
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to remove this driver?',
      content: 'This will remove the driver from the transport staff list.',
      okText: 'Yes, Remove',
      okType: 'danger',
      onOk() {
        setDrivers(drivers.filter(d => d.id !== id));
        message.success('Driver removed successfully');
      },
    });
  };

  const handleSaveDriver = (values: any) => {
    const formattedValues = {
      ...values,
      licenseExpiry: values.licenseExpiry.format('YYYY-MM-DD'),
      joiningDate: values.joiningDate.format('YYYY-MM-DD')
    };

    if (selectedDriver) {
      setDrivers(drivers.map(d => d.id === selectedDriver.id ? { ...d, ...formattedValues } : d));
      message.success('Driver details updated');
    } else {
      const newDriver: TransportDriver = {
        id: Math.random().toString(36).substr(2, 9),
        ...formattedValues,
        status: 'Active'
      };
      setDrivers([...drivers, newDriver]);
      message.success('New driver registered');
    }
    setIsModalOpen(false);
    setSelectedDriver(null);
    form.resetFields();
  };

  const filteredDrivers = drivers.filter(d => 
    d.name.toLowerCase().includes(searchText.toLowerCase()) ||
    d.licenseNumber.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Transport Staff</h2>
          <p className="text-gray-500">Manage drivers, conductors and emergency contacts</p>
        </div>
        <Button 
          type="primary" 
          icon={<UserPlus size={18} />} 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2"
        >
          Add New Staff
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={8}>
          <Card className="shadow-sm border-0">
            <Statistic title="Total Drivers" value={drivers.length} prefix={<Users size={20} className="mr-2 text-blue-500" />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="shadow-sm border-0">
            <Statistic title="Active on Duty" value={drivers.filter(d => d.status === 'Active').length} styles={{ content: { color: '#3f8600' } }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="shadow-sm border-0">
            <Statistic title="License Expiring" value={1} prefix={<AlertCircle size={20} className="mr-2 text-red-500" />} styles={{ content: { color: '#cf1322' } }} />
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            placeholder="Search by name or license number..."
            prefix={<Search size={18} className="text-gray-400" />}
            className="max-w-md"
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Space>
            <Select 
              placeholder="Status" 
              style={{ width: 150 }} 
              allowClear
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'On Leave', label: 'On Leave' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
            />
            <Button icon={<Filter size={18} />}>Filter</Button>
          </Space>
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredDrivers} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          className="border border-gray-100 rounded-lg overflow-hidden"
        />
      </Card>

      {/* Add/Edit Driver Modal */}
      <Modal
        title={selectedDriver ? "Edit Staff Details" : "Register New Transport Staff"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedDriver(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveDriver}
          className="mt-4"
        >
          <Row gutter={16}>
            <Col span={16}>
              <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
                <Input placeholder="Enter staff name" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="phone" label="Phone Number" rules={[{ required: true }]}>
                <Input placeholder="Enter contact number" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="licenseNumber" label="License Number" rules={[{ required: true }]}>
                <Input placeholder="e.g. DL-123456789" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="licenseExpiry" label="License Expiry" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="joiningDate" label="Joining Date" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="assignedVehicleId" label="Assign Vehicle">
                <Select 
                  allowClear
                  placeholder="Select vehicle"
                  options={mockVehicles.map(v => ({ value: v.id, label: `${v.vehicleNumber} (${v.type})` }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="status" label="Status" rules={[{ required: true }]}>
            <Select 
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'On Leave', label: 'On Leave' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TransportDrivers;
