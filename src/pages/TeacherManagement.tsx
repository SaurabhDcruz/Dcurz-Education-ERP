import React, { useState } from 'react';
import { Table, Button, Tag, Space, Card, Modal, Form, Input, Select, App, Row, Col } from 'antd';
import { Plus, Search, Edit, Trash2, Mail, Phone, Eye, BarChart3 } from 'lucide-react';
import { mockTeachers, subjectWiseTeacherAllocation, staffAttendanceTrend, experienceDistribution } from '../services/mockData';
import { Teacher } from '../types';
import ChartWrapper from '../components/ChartWrapper';

const TeacherManagement: React.FC = () => {
  const { message, modal } = App.useApp();
  const [showReports, setShowReports] = useState(false);
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [form] = Form.useForm();

  const handleAddTeacher = (values: any) => {
    const subjectsArray = typeof values.subjects === 'string' 
      ? values.subjects.split(',').map((s: string) => s.trim()) 
      : values.subjects;

    if (selectedTeacher) {
      // Update existing teacher
      setTeachers(teachers.map(t => t.id === selectedTeacher.id ? { ...t, ...values, subjects: subjectsArray } : t));
      message.success('Teacher updated successfully');
    } else {
      // Add new teacher
      const newTeacher: Teacher = {
        id: Math.random().toString(36).substr(2, 9),
        staffId: `STF${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        ...values,
        subjects: subjectsArray,
        status: 'Active',
      };
      setTeachers([...teachers, newTeacher]);
      message.success('Teacher added successfully');
    }
    
    setIsModalOpen(false);
    setSelectedTeacher(null);
    form.resetFields();
  };

  const handleEdit = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    form.setFieldsValue({
      ...teacher,
      subjects: teacher.subjects.join(', ')
    });
    setIsModalOpen(true);
  };

  const handleView = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setIsViewModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to delete this teacher?',
      content: 'This action cannot be undone.',
      okText: 'Yes, Delete',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        setTeachers(teachers.filter(t => t.id !== id));
        message.success('Teacher deleted successfully');
      },
    });
  };

  const columns = [
    {
      title: 'Staff ID',
      dataIndex: 'staffId',
      key: 'staffId',
      width: 120,
      fixed: 'left' as const,
      render: (text: string) => <span className="font-semibold">{text}</span>,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 180,
    },
    {
      title: 'Subjects',
      dataIndex: 'subjects',
      key: 'subjects',
      width: 200,
      render: (subjects: string[]) => (
        <div className="flex flex-wrap gap-1">
          {subjects.map(s => <Tag key={s} color="blue">{s}</Tag>)}
        </div>
      ),
    },
    {
      title: 'Qualification',
      dataIndex: 'qualification',
      key: 'qualification',
      width: 150,
    },
    {
      title: 'Contact',
      key: 'contact',
      width: 200,
      render: (_: any, record: Teacher) => (
        <div className="text-xs space-y-1">
          <div className="flex items-center gap-1 text-gray-500"><Mail size={12} /> {record.email}</div>
          <div className="flex items-center gap-1 text-gray-500"><Phone size={12} /> {record.phone}</div>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (_: any, record: Teacher) => (
        <Space>
          <Button 
            type="text" 
            icon={<Eye size={16} className="text-blue-500" />} 
            onClick={() => handleView(record)}
          />
          <Button 
            type="text" 
            icon={<Edit size={16} className="text-green-500" />} 
            onClick={() => handleEdit(record)}
          />
          <Button 
            type="text" 
            icon={<Trash2 size={16} />} 
            danger 
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Teacher Management</h2>
        <div className="flex items-center gap-2">
          <Button 
            icon={<BarChart3 size={18} />} 
            onClick={() => setShowReports(!showReports)}
          >
            {showReports ? 'Hide Reports' : 'Show Reports'}
          </Button>
          <Button type="primary" icon={<Plus size={18} />} onClick={() => setIsModalOpen(true)}>
            Add New Teacher
          </Button>
        </div>
      </div>

      {showReports && (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <Card title="Subject-wise Allocation" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[{ name: 'Teachers', data: subjectWiseTeacherAllocation.map(d => d.teachers) }]}
                options={{
                  xaxis: { categories: subjectWiseTeacherAllocation.map(d => d.subject) },
                  plotOptions: { bar: { borderRadius: 4, columnWidth: '50%' } }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Staff Attendance Trend" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="line"
                series={[{ name: 'Attendance %', data: staffAttendanceTrend.map(d => d.percentage) }]}
                options={{
                  xaxis: { categories: staffAttendanceTrend.map(d => d.date) },
                  stroke: { curve: 'smooth', width: 3 },
                  markers: { size: 5 }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Experience Distribution" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[{ name: 'Teachers', data: experienceDistribution.map(d => d.count) }]}
                options={{
                  xaxis: { categories: experienceDistribution.map(d => d.range) },
                  plotOptions: { bar: { borderRadius: 4, columnWidth: '60%' } }
                }}
                height={300}
              />
            </Card>
          </Col>
        </Row>
      )}

      <Card className="shadow-sm" variant="borderless">
        <Table 
          columns={columns} 
          dataSource={teachers} 
          rowKey="id" 
          scroll={{ x: 1000 }}
        />
      </Card>

      <Modal
        title={selectedTeacher ? "Edit Teacher" : "Add New Teacher"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedTeacher(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
      >
        <Form 
          form={form} 
          layout="vertical" 
          className="mt-4"
          onFinish={handleAddTeacher}
        >
          <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone Number" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="subjects" label="Subjects (Comma separated)" rules={[{ required: true }]}>
            <Input placeholder="e.g. Math, Science" />
          </Form.Item>
          <Form.Item name="qualification" label="Qualification" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Teacher Details"
        open={isViewModalOpen}
        onCancel={() => setIsViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsViewModalOpen(false)}>
            Close
          </Button>
        ]}
        width={500}
      >
        {selectedTeacher && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Staff ID</p>
                <p className="text-base font-medium">{selectedTeacher.staffId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Status</p>
                <Tag color={selectedTeacher.status === 'Active' ? 'green' : 'red'}>
                  {selectedTeacher.status.toUpperCase()}
                </Tag>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-500 uppercase font-semibold">Full Name</p>
                <p className="text-base font-medium">{selectedTeacher.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Email</p>
                <p className="text-base font-medium">{selectedTeacher.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Phone</p>
                <p className="text-base font-medium">{selectedTeacher.phone}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-500 uppercase font-semibold">Qualification</p>
                <p className="text-base font-medium">{selectedTeacher.qualification}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-500 uppercase font-semibold">Subjects</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedTeacher.subjects.map(s => <Tag key={s} color="blue">{s}</Tag>)}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TeacherManagement;
