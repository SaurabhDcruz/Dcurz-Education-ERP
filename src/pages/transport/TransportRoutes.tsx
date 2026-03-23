import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Card, Modal, Form, Select, InputNumber, Row, Col, App, Tooltip, Timeline, Divider, List, Avatar } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, MapPin, Bus, User, Clock, Navigation, ChevronRight, ListOrdered } from 'lucide-react';
import { mockRoutes, mockVehicles, mockDrivers } from '../../services/mockData';
import { TransportRoute, TransportStop } from '../../types';

const TransportRoutes: React.FC = () => {
  const { message, modal } = App.useApp();
  const [routes, setRoutes] = useState<TransportRoute[]>(mockRoutes);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<TransportRoute | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const columns = [
    { 
      title: 'Route No.', 
      dataIndex: 'routeNumber', 
      key: 'routeNumber', 
      width: 120,
      fixed: 'left' as const,
      render: (text: string) => <Tag color="blue" className="font-bold px-3 py-1">{text}</Tag>
    },
    { 
      title: 'Route Name', 
      dataIndex: 'routeName', 
      key: 'routeName', 
      width: 200,
      fixed: 'left' as const,
      render: (text: string) => <span className="font-medium">{text}</span>
    },
    { 
      title: 'Start Point', 
      dataIndex: 'startPoint', 
      key: 'startPoint', 
      width: 150 
    },
    { 
      title: 'End Point', 
      dataIndex: 'endPoint', 
      key: 'endPoint', 
      width: 150 
    },
    { 
      title: 'Distance (km)', 
      dataIndex: 'distance', 
      key: 'distance', 
      width: 120,
      render: (val: number) => `${val} km`
    },
    { 
      title: 'Stops', 
      key: 'stopsCount', 
      width: 100,
      render: (_: any, record: TransportRoute) => record.stops.length
    },
    { 
      title: 'Vehicle', 
      key: 'vehicle', 
      width: 150,
      render: (_: any, record: TransportRoute) => {
        const vehicle = mockVehicles.find(v => v.id === record.vehicleId);
        return vehicle ? `${vehicle.vehicleNumber} (${vehicle.type})` : 'Not Assigned';
      }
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
      width: 180,
      fixed: 'right' as const,
      render: (_: any, record: TransportRoute) => (
        <Space size="middle">
          <Tooltip title="View Route Details">
            <Button 
              type="text" 
              size="small" 
              icon={<Eye size={16} className="text-blue-500" />} 
              onClick={() => handleView(record)}
            />
          </Tooltip>
          <Tooltip title="Edit Route">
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

  const handleView = (route: TransportRoute) => {
    setSelectedRoute(route);
    setIsViewModalOpen(true);
  };

  const handleEdit = (route: TransportRoute) => {
    setSelectedRoute(route);
    form.setFieldsValue(route);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to delete this route?',
      content: 'This will remove the route and its stop assignments.',
      okText: 'Yes, Delete',
      okType: 'danger',
      onOk() {
        setRoutes(routes.filter(r => r.id !== id));
        message.success('Route deleted successfully');
      },
    });
  };

  const handleSaveRoute = (values: any) => {
    if (selectedRoute) {
      setRoutes(routes.map(r => r.id === selectedRoute.id ? { ...r, ...values } : r));
      message.success('Route updated successfully');
    } else {
      const newRoute: TransportRoute = {
        id: Math.random().toString(36).substr(2, 9),
        ...values,
        stops: [], // Stops would be added in a separate step or nested form
        status: 'Active'
      };
      setRoutes([...routes, newRoute]);
      message.success('New route created');
    }
    setIsModalOpen(false);
    setSelectedRoute(null);
    form.resetFields();
  };

  const filteredRoutes = routes.filter(r => 
    r.routeName.toLowerCase().includes(searchText.toLowerCase()) ||
    r.routeNumber.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Transport Routes</h2>
          <p className="text-gray-500">Manage school bus routes, stops and assignments</p>
        </div>
        <Space>
          <Button icon={<Download size={18} />}>Export</Button>
          <Button 
            type="primary" 
            icon={<Plus size={18} />} 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2"
          >
            Create New Route
          </Button>
        </Space>
      </div>

      <Card className="shadow-sm border-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            placeholder="Search by route name or number..."
            prefix={<Search size={18} className="text-gray-400" />}
            className="max-w-md"
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Space>
            <Select 
              placeholder="Filter by Status" 
              style={{ width: 180 }} 
              allowClear
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
            />
            <Button icon={<Filter size={18} />}>Filter</Button>
          </Space>
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredRoutes} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
          className="border border-gray-100 rounded-lg overflow-hidden"
        />
      </Card>

      {/* Add/Edit Route Modal */}
      <Modal
        title={selectedRoute ? "Edit Route Details" : "Create New Transport Route"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedRoute(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveRoute}
          className="mt-4"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="routeName" label="Route Name" rules={[{ required: true }]}>
                <Input placeholder="e.g. North Zone Route" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="routeNumber" label="Route Number" rules={[{ required: true }]}>
                <Input placeholder="e.g. 101" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="startPoint" label="Start Point" rules={[{ required: true }]}>
                <Input placeholder="e.g. School Campus" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="endPoint" label="End Point" rules={[{ required: true }]}>
                <Input placeholder="e.g. City Center" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="distance" label="Total Distance (km)" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} min={1} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="vehicleId" label="Assign Vehicle" rules={[{ required: true }]}>
                <Select 
                  options={mockVehicles.map(v => ({ value: v.id, label: `${v.vehicleNumber} (${v.type})` }))}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="driverId" label="Assign Driver" rules={[{ required: true }]}>
                <Select 
                  options={mockDrivers.map(d => ({ value: d.id, label: d.name }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="status" label="Status" rules={[{ required: true }]}>
            <Select 
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* View Route Details Modal */}
      <Modal
        title="Route Information & Stops"
        open={isViewModalOpen}
        onCancel={() => setIsViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsViewModalOpen(false)}>Close</Button>
        ]}
        width={700}
      >
        {selectedRoute && (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                  <Navigation size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedRoute.routeName}</h3>
                  <p className="text-gray-500">Route No: {selectedRoute.routeNumber} • {selectedRoute.distance} km total</p>
                </div>
              </div>
              <Tag color="green" className="px-3 py-1 text-sm">ACTIVE</Tag>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card size="small" className="border-gray-100 shadow-none">
                <h4 className="text-xs font-bold uppercase text-gray-400 mb-3">Assigned Staff</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Avatar icon={<User size={16} />} className="bg-gray-100 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium">Driver</p>
                      <p className="text-xs text-gray-500">{mockDrivers.find(d => d.id === selectedRoute.driverId)?.name || 'N/A'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Avatar icon={<Bus size={16} />} className="bg-gray-100 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium">Vehicle</p>
                      <p className="text-xs text-gray-500">{mockVehicles.find(v => v.id === selectedRoute.vehicleId)?.vehicleNumber || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </Card>
              <Card size="small" className="border-gray-100 shadow-none">
                <h4 className="text-xs font-bold uppercase text-gray-400 mb-3">Route Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Total Stops:</span>
                    <span className="font-medium">{selectedRoute.stops.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Est. Time:</span>
                    <span className="font-medium">45 mins</span>
                  </div>
                </div>
              </Card>
            </div>

            <Divider className="m-0">Route Stops & Timeline</Divider>
            
            <div className="max-h-[300px] overflow-y-auto pr-4">
              <Timeline
                items={selectedRoute.stops.map((stop, index) => ({
                  color: index === 0 ? 'green' : index === selectedRoute.stops.length - 1 ? 'red' : 'blue',
                  content: (
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-gray-800">{stop.name}</p>
                        <p className="text-xs text-gray-500">{stop.address}</p>
                        {stop.landmark && <Tag className="mt-1 text-[10px]">{stop.landmark}</Tag>}
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-blue-600 flex items-center gap-1">
                          <Clock size={12} /> {stop.arrivalTime}
                        </p>
                        <p className="text-xs text-gray-400">{stop.distanceFromPrev} km from prev</p>
                      </div>
                    </div>
                  ),
                }))}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TransportRoutes;
