import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Card, Modal, Form, Select, InputNumber, Row, Col, App, Tooltip, DatePicker, Statistic, Divider, Progress, Tabs } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, Bus, User, Clock, Navigation, ChevronRight, ListOrdered, Fuel, ShieldCheck, FileCheck, Settings, History, AlertTriangle } from 'lucide-react';
import dayjs from 'dayjs';
import { mockVehicles } from '../../services/mockData';
import { TransportVehicle } from '../../types';

const TransportVehicles: React.FC = () => {
  const { message, modal } = App.useApp();
  const [vehicles, setVehicles] = useState<TransportVehicle[]>(mockVehicles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<TransportVehicle | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const columns = [
    { 
      title: 'Vehicle No.', 
      dataIndex: 'vehicleNumber', 
      key: 'vehicleNumber', 
      width: 150,
      fixed: 'left' as const,
      render: (text: string) => <span className="font-bold text-blue-600">{text}</span>
    },
    { 
      title: 'Type', 
      dataIndex: 'type', 
      key: 'type', 
      width: 120,
      render: (type: string) => <Tag color="blue">{type}</Tag>
    },
    { 
      title: 'Model', 
      dataIndex: 'model', 
      key: 'model', 
      width: 180 
    },
    { 
      title: 'Capacity', 
      dataIndex: 'capacity', 
      key: 'capacity', 
      width: 120,
      render: (val: number) => `${val} Seats`
    },
    { 
      title: 'Insurance Expiry', 
      dataIndex: 'insuranceExpiry', 
      key: 'insuranceExpiry', 
      width: 150,
      render: (date: string) => {
        const isExpiring = dayjs(date).isBefore(dayjs().add(30, 'day'));
        return <span className={isExpiring ? 'text-red-500 font-bold' : ''}>{date}</span>;
      }
    },
    { 
      title: 'Fuel Type', 
      dataIndex: 'fuelType', 
      key: 'fuelType', 
      width: 120,
      render: (fuel: string) => (
        <Space size="small">
          <Fuel size={14} className="text-gray-400" />
          <span>{fuel}</span>
        </Space>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Active' ? 'green' : status === 'Maintenance' ? 'orange' : 'red'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 200,
      fixed: 'right' as const,
      render: (_: any, record: TransportVehicle) => (
        <Space size="middle">
          <Tooltip title="Maintenance Logs">
            <Button 
              type="text" 
              size="small" 
              icon={<History size={16} className="text-blue-500" />} 
              onClick={() => handleMaintenance(record)}
            />
          </Tooltip>
          <Tooltip title="Edit Vehicle">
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

  const handleEdit = (vehicle: TransportVehicle) => {
    setSelectedVehicle(vehicle);
    form.setFieldsValue({
      ...vehicle,
      insuranceExpiry: dayjs(vehicle.insuranceExpiry),
      fitnessExpiry: dayjs(vehicle.fitnessExpiry),
      pucExpiry: dayjs(vehicle.pucExpiry)
    });
    setIsModalOpen(true);
  };

  const handleMaintenance = (vehicle: TransportVehicle) => {
    setSelectedVehicle(vehicle);
    setIsMaintenanceModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to remove this vehicle?',
      content: 'This will remove the vehicle from the transport fleet.',
      okText: 'Yes, Remove',
      okType: 'danger',
      onOk() {
        setVehicles(vehicles.filter(v => v.id !== id));
        message.success('Vehicle removed successfully');
      },
    });
  };

  const handleSaveVehicle = (values: any) => {
    const formattedValues = {
      ...values,
      insuranceExpiry: values.insuranceExpiry.format('YYYY-MM-DD'),
      fitnessExpiry: values.fitnessExpiry.format('YYYY-MM-DD'),
      pucExpiry: values.pucExpiry.format('YYYY-MM-DD')
    };

    if (selectedVehicle) {
      setVehicles(vehicles.map(v => v.id === selectedVehicle.id ? { ...v, ...formattedValues } : v));
      message.success('Vehicle details updated');
    } else {
      const newVehicle: TransportVehicle = {
        id: Math.random().toString(36).substr(2, 9),
        ...formattedValues,
        status: 'Active'
      };
      setVehicles([...vehicles, newVehicle]);
      message.success('New vehicle registered');
    }
    setIsModalOpen(false);
    setSelectedVehicle(null);
    form.resetFields();
  };

  const filteredVehicles = vehicles.filter(v => 
    v.vehicleNumber.toLowerCase().includes(searchText.toLowerCase()) ||
    v.model.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Vehicle Fleet</h2>
          <p className="text-gray-500">Manage school transport vehicles, maintenance and compliance</p>
        </div>
        <Button 
          type="primary" 
          icon={<Plus size={18} />} 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2"
        >
          Register New Vehicle
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Total Fleet" value={vehicles.length} prefix={<Bus size={20} className="mr-2 text-blue-500" />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Active Vehicles" value={vehicles.filter(v => v.status === 'Active').length} styles={{ content: { color: '#3f8600' } }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Under Maintenance" value={vehicles.filter(v => v.status === 'Maintenance').length} styles={{ content: { color: '#faad14' } }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Compliance Alerts" value={2} prefix={<AlertTriangle size={20} className="mr-2 text-red-500" />} styles={{ content: { color: '#cf1322' } }} />
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            placeholder="Search by vehicle number or model..."
            prefix={<Search size={18} className="text-gray-400" />}
            className="max-w-md"
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Space>
            <Select 
              placeholder="Vehicle Type" 
              style={{ width: 150 }} 
              allowClear
              options={[
                { value: 'Bus', label: 'Bus' },
                { value: 'Van', label: 'Van' },
                { value: 'Mini-Bus', label: 'Mini-Bus' },
              ]}
            />
            <Button icon={<Filter size={18} />}>Filter</Button>
          </Space>
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredVehicles} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
          className="border border-gray-100 rounded-lg overflow-hidden"
        />
      </Card>

      {/* Add/Edit Vehicle Modal */}
      <Modal
        title={selectedVehicle ? "Edit Vehicle Details" : "Register New Vehicle"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedVehicle(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveVehicle}
          className="mt-4"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="vehicleNumber" label="Vehicle Number" rules={[{ required: true }]}>
                <Input placeholder="e.g. AB-123-CD" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="type" label="Vehicle Type" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 'Bus', label: 'Bus' },
                    { value: 'Van', label: 'Van' },
                    { value: 'Mini-Bus', label: 'Mini-Bus' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="model" label="Vehicle Model" rules={[{ required: true }]}>
                <Input placeholder="e.g. Tata Starbus" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="year" label="Year" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} min={2000} max={dayjs().year()} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="capacity" label="Capacity" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} min={1} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="fuelType" label="Fuel Type" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 'Diesel', label: 'Diesel' },
                    { value: 'Petrol', label: 'Petrol' },
                    { value: 'CNG', label: 'CNG' },
                    { value: 'Electric', label: 'Electric' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 'Active', label: 'Active' },
                    { value: 'Maintenance', label: 'Maintenance' },
                    { value: 'Retired', label: 'Retired' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="gpsId" label="GPS Tracking ID">
                <Input placeholder="e.g. GPS-9988" />
              </Form.Item>
            </Col>
          </Row>
          <Divider className="m-0">Compliance & Certificates</Divider>
          <Row gutter={16} className="mt-4">
            <Col span={8}>
              <Form.Item name="insuranceExpiry" label="Insurance Expiry" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="fitnessExpiry" label="Fitness Expiry" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="pucExpiry" label="PUC Expiry" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* Maintenance Modal */}
      <Modal
        title="Vehicle Maintenance Logs"
        open={isMaintenanceModalOpen}
        onCancel={() => setIsMaintenanceModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsMaintenanceModalOpen(false)}>Close</Button>,
          <Button key="add" type="primary" icon={<Plus size={16} />}>Add Log</Button>
        ]}
        width={700}
      >
        {selectedVehicle && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                  <Bus size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedVehicle.vehicleNumber}</h3>
                  <p className="text-gray-500">{selectedVehicle.model} • {selectedVehicle.type}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 uppercase font-bold">Health Status</p>
                <Progress percent={85} size="small" strokeColor="#52c41a" />
              </div>
            </div>

            <Tabs 
              defaultActiveKey="1"
              items={[
                {
                  key: '1',
                  label: <span><History size={16} className="inline mr-1" /> Service History</span>,
                  children: (
                    <Table 
                      size="small"
                      dataSource={[
                        { id: '1', date: '2024-02-15', type: 'Full Service', cost: 12500, center: 'Main Service Center', status: 'Completed' },
                        { id: '2', date: '2023-11-10', type: 'Oil Change', cost: 3500, center: 'City Garage', status: 'Completed' },
                      ]}
                      columns={[
                        { title: 'Date', dataIndex: 'date', key: 'date' },
                        { title: 'Service Type', dataIndex: 'type', key: 'type' },
                        { title: 'Cost (Rs.)', dataIndex: 'cost', key: 'cost', render: (val) => val.toLocaleString() },
                        { title: 'Status', dataIndex: 'status', key: 'status', render: (val) => <Tag color="green">{val}</Tag> },
                      ]}
                    />
                  ),
                },
                {
                  key: '2',
                  label: <span><Settings size={16} className="inline mr-1" /> Expenses</span>,
                  children: (
                    <div className="grid grid-cols-2 gap-4">
                      <Card size="small" className="bg-gray-50 border-0">
                        <Statistic title="Fuel (This Month)" value={45000} prefix="Rs." />
                      </Card>
                      <Card size="small" className="bg-gray-50 border-0">
                        <Statistic title="Repairs (This Year)" value={18500} prefix="Rs." />
                      </Card>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TransportVehicles;
