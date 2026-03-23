import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Card, Modal, Form, Select, DatePicker, Row, Col, App, Tooltip, Avatar, Statistic, Divider, Alert, Tabs } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, User, Calendar, Clock, AlertCircle, CheckCircle2, RotateCcw, Bookmark, CreditCard, History, UserPlus, BookOpen } from 'lucide-react';
import dayjs from 'dayjs';
import { mockLibraryMembers, mockStudents, mockTeachers } from '../../services/mockData';
import { LibraryMember } from '../../types';

const LibraryMembers: React.FC = () => {
  const { message, modal } = App.useApp();
  const [members, setMembers] = useState<LibraryMember[]>(mockLibraryMembers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<LibraryMember | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const columns = [
    { 
      title: 'Member Name', 
      dataIndex: 'name', 
      key: 'name', 
      width: 200,
      fixed: 'left' as const,
      render: (text: string, record: LibraryMember) => (
        <Space>
          <Avatar icon={<User size={16} />} className="bg-blue-100 text-blue-500" />
          <div className="flex flex-col">
            <span className="font-medium">{text}</span>
            <span className="text-xs text-gray-400">{record.type}</span>
          </div>
        </Space>
      )
    },
    { 
      title: 'Registration Date', 
      dataIndex: 'registrationDate', 
      key: 'registrationDate', 
      width: 150 
    },
    { 
      title: 'Expiry Date', 
      dataIndex: 'expiryDate', 
      key: 'expiryDate', 
      width: 150,
      render: (date: string) => {
        const isExpired = dayjs(date).isBefore(dayjs());
        return <span className={isExpired ? 'text-red-500 font-bold' : ''}>{date}</span>;
      }
    },
    { 
      title: 'Books Borrowed', 
      dataIndex: 'borrowedCount', 
      key: 'borrowedCount', 
      width: 150,
      render: (count: number, record: LibraryMember) => (
        <span>{count} / {record.maxBooksAllowed}</span>
      )
    },
    { 
      title: 'Status', 
      dataIndex: 'status', 
      key: 'status', 
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Active' ? 'green' : status === 'Expired' ? 'red' : 'orange'}>
          {status.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Action',
      key: 'action',
      width: 200,
      fixed: 'right' as const,
      render: (_: any, record: LibraryMember) => (
        <Space size="middle">
          <Tooltip title="View History">
            <Button 
              type="text" 
              size="small" 
              icon={<History size={16} className="text-blue-500" />} 
              onClick={() => handleViewHistory(record)}
            />
          </Tooltip>
          <Tooltip title="ID Card">
            <Button 
              type="text" 
              size="small" 
              icon={<CreditCard size={16} className="text-purple-500" />} 
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button 
              type="text" 
              size="small" 
              icon={<Edit size={16} className="text-gray-500" />} 
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Tooltip title="Deactivate">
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

  const handleEdit = (member: LibraryMember) => {
    setSelectedMember(member);
    form.setFieldsValue({
      ...member,
      registrationDate: dayjs(member.registrationDate),
      expiryDate: dayjs(member.expiryDate)
    });
    setIsModalOpen(true);
  };

  const handleViewHistory = (member: LibraryMember) => {
    setSelectedMember(member);
    setIsHistoryModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to deactivate this membership?',
      content: 'The member will no longer be able to borrow books.',
      okText: 'Yes, Deactivate',
      okType: 'danger',
      onOk() {
        setMembers(members.map(m => m.id === id ? { ...m, status: 'Suspended' } : m));
        message.success('Membership suspended successfully');
      },
    });
  };

  const handleSaveMember = (values: any) => {
    const formattedValues = {
      ...values,
      registrationDate: values.registrationDate.format('YYYY-MM-DD'),
      expiryDate: values.expiryDate.format('YYYY-MM-DD')
    };

    if (selectedMember) {
      setMembers(members.map(m => m.id === selectedMember.id ? { ...m, ...formattedValues } : m));
      message.success('Membership updated successfully');
    } else {
      const newMember: LibraryMember = {
        id: Math.random().toString(36).substr(2, 9),
        ...formattedValues,
        borrowedCount: 0,
        status: 'Active'
      };
      setMembers([...members, newMember]);
      message.success('New library membership activated');
    }
    setIsModalOpen(false);
    setSelectedMember(null);
    form.resetFields();
  };

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Library Members</h2>
          <p className="text-gray-500">Manage student and teacher library memberships</p>
        </div>
        <Button 
          type="primary" 
          icon={<UserPlus size={18} />} 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2"
        >
          Activate New Member
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Total Members" value={members.length} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Active Members" value={members.filter(m => m.status === 'Active').length} styles={{ content: { color: '#3f8600' } }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Expired Members" value={members.filter(m => m.status === 'Expired').length} styles={{ content: { color: '#cf1322' } }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic title="Suspended" value={members.filter(m => m.status === 'Suspended').length} styles={{ content: { color: '#faad14' } }} />
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            placeholder="Search members by name..."
            prefix={<Search size={18} className="text-gray-400" />}
            className="max-w-md"
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Space>
            <Select 
              placeholder="Member Type" 
              style={{ width: 150 }} 
              allowClear
              options={[
                { value: 'Student', label: 'Student' },
                { value: 'Teacher', label: 'Teacher' },
                { value: 'Staff', label: 'Staff' },
              ]}
            />
            <Button icon={<Filter size={18} />}>Filter</Button>
          </Space>
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredMembers} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          className="border border-gray-100 rounded-lg overflow-hidden"
        />
      </Card>

      {/* Add/Edit Member Modal */}
      <Modal
        title={selectedMember ? "Edit Membership Details" : "Activate New Library Membership"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedMember(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveMember}
          className="mt-4"
          initialValues={{
            registrationDate: dayjs(),
            expiryDate: dayjs().add(1, 'year'),
            maxBooksAllowed: 3,
            finePerDay: 5
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="type" label="Member Type" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 'Student', label: 'Student' },
                    { value: 'Teacher', label: 'Teacher' },
                    { value: 'Staff', label: 'Staff' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="userId" label="Select Student/Teacher" rules={[{ required: true }]}>
                <Select 
                  showSearch
                  placeholder="Search by name"
                  optionFilterProp="children"
                  options={[
                    ...mockStudents.map(s => ({ value: s.id, label: `${s.name} (Student - Class ${s.class})` })),
                    ...mockTeachers.map(t => ({ value: t.staffId, label: `${t.name} (Teacher)` }))
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="name" label="Display Name" rules={[{ required: true }]}>
                <Input placeholder="Enter member name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="status" label="Membership Status" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 'Active', label: 'Active' },
                    { value: 'Expired', label: 'Expired' },
                    { value: 'Suspended', label: 'Suspended' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="registrationDate" label="Registration Date" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="expiryDate" label="Expiry Date" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="maxBooksAllowed" label="Max Books Allowed" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 1, label: '1 Book' },
                    { value: 3, label: '3 Books' },
                    { value: 5, label: '5 Books' },
                    { value: 10, label: '10 Books' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="finePerDay" label="Fine per Day (Rs.)" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 2, label: 'Rs. 2' },
                    { value: 5, label: 'Rs. 5' },
                    { value: 10, label: 'Rs. 10' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* History Modal */}
      <Modal
        title="Member History"
        open={isHistoryModalOpen}
        onCancel={() => setIsHistoryModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsHistoryModalOpen(false)}>Close</Button>
        ]}
        width={800}
      >
        {selectedMember && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
              <Avatar size={64} icon={<User size={32} />} className="bg-blue-100 text-blue-500" />
              <div>
                <h3 className="text-xl font-bold">{selectedMember.name}</h3>
                <p className="text-gray-500">{selectedMember.type} Member • ID: {selectedMember.userId}</p>
                <Tag color={selectedMember.status === 'Active' ? 'green' : 'red'} className="mt-1">
                  {selectedMember.status.toUpperCase()}
                </Tag>
              </div>
            </div>

            <Tabs 
              defaultActiveKey="1"
              items={[
                {
                  key: '1',
                  label: <span><BookOpen size={16} className="inline mr-1" /> Borrowing History</span>,
                  children: (
                    <Table 
                      size="small"
                      dataSource={[]} // Mock history would go here
                      columns={[
                        { title: 'Book Title', dataIndex: 'title', key: 'title' },
                        { title: 'Issue Date', dataIndex: 'issue', key: 'issue' },
                        { title: 'Return Date', dataIndex: 'return', key: 'return' },
                        { title: 'Status', dataIndex: 'status', key: 'status' },
                      ]}
                      locale={{ emptyText: 'No borrowing history found' }}
                    />
                  ),
                },
                {
                  key: '2',
                  label: <span><CreditCard size={16} className="inline mr-1" /> Fine History</span>,
                  children: (
                    <Table 
                      size="small"
                      dataSource={[]} // Mock fine history would go here
                      columns={[
                        { title: 'Date', dataIndex: 'date', key: 'date' },
                        { title: 'Amount', dataIndex: 'amount', key: 'amount' },
                        { title: 'Reason', dataIndex: 'reason', key: 'reason' },
                        { title: 'Status', dataIndex: 'status', key: 'status' },
                      ]}
                      locale={{ emptyText: 'No fine history found' }}
                    />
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

export default LibraryMembers;
