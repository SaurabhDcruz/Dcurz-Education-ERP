import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Modal, Form, Select, Row, Col, App, Card } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, BarChart3 } from 'lucide-react';
import { mockStudents, classWisePopulation, studentGrowthData, sectionWiseDistribution } from '../services/mockData';
import { Student } from '../types';
import ChartWrapper from '../components/ChartWrapper';

const StudentManagement: React.FC = () => {
  const { message, modal } = App.useApp();
  const [showReports, setShowReports] = useState(false);
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterClass, setFilterClass] = useState<string | undefined>(undefined);

  const columns = [
    { 
      title: 'Admission No', 
      dataIndex: 'admissionNo', 
      key: 'admissionNo', 
      width: 120,
      fixed: 'left' as const
    },
    { 
      title: 'Name', 
      dataIndex: 'name', 
      key: 'name', 
      className: 'font-medium',
      width: 180,
      fixed: 'left' as const
    },
    { 
      title: 'Class', 
      dataIndex: 'class', 
      key: 'class', 
      width: 100,
      render: (t: any, r: any) => `${t}${r.section}` 
    },
    { 
      title: 'Roll No', 
      dataIndex: 'rollNo', 
      key: 'rollNo',
      width: 100
    },
    { 
      title: 'Parent Name', 
      dataIndex: 'parentName', 
      key: 'parentName',
      width: 150
    },
    { 
      title: 'Contact', 
      dataIndex: 'phone', 
      key: 'phone',
      width: 150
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
      render: (_: any, record: Student) => (
        <Space size="middle">
          <Button 
            type="text" 
            size="small" 
            icon={<Eye size={16} className="text-blue-500" />} 
            onClick={() => handleView(record)}
          />
          <Button 
            type="text" 
            size="small" 
            icon={<Edit size={16} className="text-gray-500" />} 
            onClick={() => handleEdit(record)}
          />
          <Button 
            type="text" 
            size="small" 
            danger
            icon={<Trash2 size={16} />} 
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  const handleView = (student: Student) => {
    setSelectedStudent(student);
    setIsViewModalOpen(true);
  };

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    form.setFieldsValue(student);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to delete this student?',
      content: 'This action cannot be undone.',
      okText: 'Yes, Delete',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        setStudents(students.filter(s => s.id !== id));
        message.success('Student deleted successfully');
      },
    });
  };

  const handleAddStudent = (values: any) => {
    if (selectedStudent) {
      // Update existing student
      setStudents(students.map(s => s.id === selectedStudent.id ? { ...s, ...values } : s));
      message.success('Student updated successfully');
    } else {
      // Add new student
      const newStudent: Student = {
        id: Math.random().toString(36).substr(2, 9),
        admissionNo: `ADM${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        ...values,
        status: 'Active',
      };
      setStudents([...students, newStudent]);
      message.success('Student added successfully');
    }
    setIsModalOpen(false);
    setSelectedStudent(null);
    form.resetFields();
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchText.toLowerCase()) ||
      s.admissionNo.toLowerCase().includes(searchText.toLowerCase());
    const matchesClass = filterClass ? s.class === filterClass : true;
    return matchesSearch && matchesClass;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Student Management</h2>
        <div className="flex items-center gap-2">
          <Button 
            icon={<BarChart3 size={18} />} 
            onClick={() => setShowReports(!showReports)}
          >
            {showReports ? 'Hide Reports' : 'Show Reports'}
          </Button>
          <Button 
            type="primary" 
            icon={<Plus size={18} />} 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2"
          >
            Add New Student
          </Button>
        </div>
      </div>

      {showReports && (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <Card title="Class-wise Population" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[{ name: 'Students', data: classWisePopulation.map(d => d.students) }]}
                options={{
                  plotOptions: { bar: { horizontal: true, borderRadius: 4 } },
                  xaxis: { categories: classWisePopulation.map(d => d.class) }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Student Growth" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="line"
                series={[{ name: 'Total Students', data: studentGrowthData.map(d => d.count) }]}
                options={{
                  xaxis: { categories: studentGrowthData.map(d => d.year) },
                  stroke: { curve: 'smooth', width: 3 },
                  markers: { size: 5 }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Section-wise Distribution" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[
                  { name: 'Section A', data: sectionWiseDistribution.map(d => d.A) },
                  { name: 'Section B', data: sectionWiseDistribution.map(d => d.B) },
                  { name: 'Section C', data: sectionWiseDistribution.map(d => d.C) }
                ]}
                options={{
                  chart: { stacked: true },
                  xaxis: { categories: sectionWiseDistribution.map(d => d.class) },
                  plotOptions: { bar: { horizontal: false, borderRadius: 4 } }
                }}
                height={300}
              />
            </Card>
          </Col>
        </Row>
      )}

      <div className="flex flex-col md:flex-row gap-4 bg-gray-50 p-4 rounded-lg">
        <Input
          placeholder="Search by name or admission no..."
          prefix={<Search size={18} className="text-gray-400" />}
          className="max-w-md"
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Space>
          <Select 
            placeholder="Filter by Class" 
            style={{ width: 150 }} 
            allowClear
            onChange={(value) => setFilterClass(value)}
            options={[
              { value: '9', label: 'Class 9' },
              { value: '10', label: 'Class 10' },
              { value: '11', label: 'Class 11' },
              { value: '12', label: 'Class 12' },
            ]}
          />
          <Button icon={<Filter size={18} />}>More Filters</Button>
        </Space>
      </div>

      <Table 
        columns={columns} 
        dataSource={filteredStudents} 
        rowKey="id"
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1000 }}
        className="shadow-sm border border-gray-100 rounded-lg overflow-hidden"
      />

      <Modal
        title={selectedStudent ? "Edit Student" : "Add New Student"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedStudent(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddStudent}
          className="mt-4"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
                <Input placeholder="Enter student name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email' }]}>
                <Input placeholder="Enter email" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="class" label="Class" rules={[{ required: true }]}>
                <Select 
                  placeholder="Select Class"
                  options={[
                    { value: '9', label: '9' },
                    { value: '10', label: '10' },
                    { value: '11', label: '11' },
                    { value: '12', label: '12' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="section" label="Section" rules={[{ required: true }]}>
                <Select 
                  placeholder="Select Section"
                  options={[
                    { value: 'A', label: 'A' },
                    { value: 'B', label: 'B' },
                    { value: 'C', label: 'C' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="rollNo" label="Roll Number" rules={[{ required: true }]}>
                <Input placeholder="Roll No" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="parentName" label="Parent/Guardian Name" rules={[{ required: true }]}>
                <Input placeholder="Enter parent name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="phone" label="Contact Number" rules={[{ required: true }]}>
                <Input placeholder="Enter phone number" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
      <Modal
        title="Student Details"
        open={isViewModalOpen}
        onCancel={() => setIsViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsViewModalOpen(false)}>
            Close
          </Button>
        ]}
        width={600}
      >
        {selectedStudent && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Admission No</p>
                <p className="text-base font-medium">{selectedStudent.admissionNo}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Status</p>
                <Tag color={selectedStudent.status === 'Active' ? 'green' : 'red'}>
                  {selectedStudent.status.toUpperCase()}
                </Tag>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Full Name</p>
                <p className="text-base font-medium">{selectedStudent.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Email</p>
                <p className="text-base font-medium">{selectedStudent.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Class & Section</p>
                <p className="text-base font-medium">{selectedStudent.class}{selectedStudent.section}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Roll Number</p>
                <p className="text-base font-medium">{selectedStudent.rollNo}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Parent Name</p>
                <p className="text-base font-medium">{selectedStudent.parentName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Contact Number</p>
                <p className="text-base font-medium">{selectedStudent.phone}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StudentManagement;
