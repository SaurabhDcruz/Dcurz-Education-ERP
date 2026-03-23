import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Card, Modal, Form, Select, DatePicker, Row, Col, App, Tooltip, Tabs, Statistic, Divider, Alert } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, QrCode, BookOpen, User, Calendar, Clock, AlertCircle, CheckCircle2, RotateCcw, Bookmark } from 'lucide-react';
import dayjs from 'dayjs';
import { mockBooks, mockLibraryMembers, mockBookIssues } from '../../services/mockData';
import { Book, LibraryMember, BookIssue } from '../../types';

const IssueReturn: React.FC = () => {
  const { message, modal } = App.useApp();
  const [issues, setIssues] = useState<BookIssue[]>(mockBookIssues);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<BookIssue | null>(null);
  const [issueForm] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const columns = [
    { 
      title: 'Book Title', 
      dataIndex: 'bookTitle', 
      key: 'bookTitle', 
      width: 200,
      fixed: 'left' as const,
      render: (text: string) => <span className="font-medium">{text}</span>
    },
    { 
      title: 'Member Name', 
      dataIndex: 'memberName', 
      key: 'memberName', 
      width: 180,
      fixed: 'left' as const 
    },
    { 
      title: 'Issue Date', 
      dataIndex: 'issueDate', 
      key: 'issueDate', 
      width: 120 
    },
    { 
      title: 'Due Date', 
      dataIndex: 'dueDate', 
      key: 'dueDate', 
      width: 120,
      render: (date: string, record: BookIssue) => {
        const isOverdue = dayjs(date).isBefore(dayjs()) && record.status === 'Issued';
        return <span className={isOverdue ? 'text-red-500 font-bold' : ''}>{date}</span>;
      }
    },
    { 
      title: 'Status', 
      dataIndex: 'status', 
      key: 'status', 
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Issued' ? 'blue' : status === 'Returned' ? 'green' : 'red'}>
          {status.toUpperCase()}
        </Tag>
      )
    },
    { 
      title: 'Fine (Rs.)', 
      dataIndex: 'fineAmount', 
      key: 'fineAmount', 
      width: 100,
      render: (fine: number) => fine > 0 ? <span className="text-red-500 font-bold">{fine}</span> : 0
    },
    {
      title: 'Action',
      key: 'action',
      width: 180,
      fixed: 'right' as const,
      render: (_: any, record: BookIssue) => (
        <Space size="middle">
          {record.status === 'Issued' || record.status === 'Overdue' ? (
            <>
              <Tooltip title="Return Book">
                <Button 
                  type="primary" 
                  size="small" 
                  icon={<RotateCcw size={14} />} 
                  onClick={() => handleReturn(record)}
                  className="bg-green-600 border-green-600 hover:bg-green-700"
                >
                  Return
                </Button>
              </Tooltip>
              <Tooltip title="Renew Book">
                <Button 
                  type="default" 
                  size="small" 
                  icon={<RotateCcw size={14} />} 
                  onClick={() => handleRenew(record)}
                >
                  Renew
                </Button>
              </Tooltip>
            </>
          ) : (
            <Tag color="default">COMPLETED</Tag>
          )}
        </Space>
      ),
    },
  ];

  const handleIssueBook = (values: any) => {
    const book = mockBooks.find(b => b.id === values.bookId);
    const member = mockLibraryMembers.find(m => m.id === values.memberId);

    if (!book || !member) return;

    if (book.availableCopies <= 0) {
      message.error('Book is currently out of stock');
      return;
    }

    if (member.borrowedCount >= member.maxBooksAllowed) {
      message.error(`Member has reached borrowing limit of ${member.maxBooksAllowed} books`);
      return;
    }

    const newIssue: BookIssue = {
      id: Math.random().toString(36).substr(2, 9),
      bookId: book.id,
      bookTitle: book.title,
      memberId: member.id,
      memberName: member.name,
      issueDate: values.issueDate.format('YYYY-MM-DD'),
      dueDate: values.dueDate.format('YYYY-MM-DD'),
      status: 'Issued',
      fineAmount: 0,
      renewalCount: 0
    };

    setIssues([newIssue, ...issues]);
    setIsIssueModalOpen(false);
    issueForm.resetFields();
    message.success(`Book "${book.title}" issued to ${member.name}`);
  };

  const handleReturn = (issue: BookIssue) => {
    setSelectedIssue(issue);
    setIsReturnModalOpen(true);
  };

  const confirmReturn = () => {
    if (!selectedIssue) return;

    setIssues(issues.map(i => i.id === selectedIssue.id ? { 
      ...i, 
      status: 'Returned', 
      returnDate: dayjs().format('YYYY-MM-DD') 
    } : i));
    
    setIsReturnModalOpen(false);
    setSelectedIssue(null);
    message.success('Book returned successfully');
  };

  const handleRenew = (issue: BookIssue) => {
    if (issue.renewalCount >= 2) {
      message.warning('Maximum renewal limit reached for this book');
      return;
    }

    modal.confirm({
      title: 'Renew Book',
      content: `Do you want to renew "${issue.bookTitle}" for another 14 days?`,
      onOk() {
        const newDueDate = dayjs(issue.dueDate).add(14, 'day').format('YYYY-MM-DD');
        setIssues(issues.map(i => i.id === issue.id ? { 
          ...i, 
          dueDate: newDueDate,
          renewalCount: i.renewalCount + 1
        } : i));
        message.success('Book renewed successfully');
      }
    });
  };

  const filteredIssues = issues.filter(i => 
    i.bookTitle.toLowerCase().includes(searchText.toLowerCase()) ||
    i.memberName.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Issue & Return</h2>
          <p className="text-gray-500">Manage book circulation, renewals and overdue tracking</p>
        </div>
        <Button 
          type="primary" 
          icon={<Plus size={18} />} 
          onClick={() => setIsIssueModalOpen(true)}
          className="flex items-center gap-2"
        >
          Issue New Book
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 bg-blue-50">
            <Statistic 
              title="Total Issued" 
              value={issues.filter(i => i.status === 'Issued').length} 
              prefix={<BookOpen size={20} className="mr-2 text-blue-500" />} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 bg-red-50">
            <Statistic 
              title="Overdue Books" 
              value={issues.filter(i => i.status === 'Overdue').length} 
              prefix={<AlertCircle size={20} className="mr-2 text-red-500" />} 
              styles={{ content: { color: '#cf1322' } }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 bg-green-50">
            <Statistic 
              title="Returned Today" 
              value={issues.filter(i => i.status === 'Returned' && i.returnDate === dayjs().format('YYYY-MM-DD')).length} 
              prefix={<CheckCircle2 size={20} className="mr-2 text-green-500" />} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 bg-purple-50">
            <Statistic 
              title="Total Fines" 
              value={issues.reduce((acc, i) => acc + i.fineAmount, 0)} 
              prefix={<span className="mr-2 text-purple-500 font-bold">Rs.</span>} 
            />
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            placeholder="Search by book or member name..."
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
                { value: 'Issued', label: 'Issued' },
                { value: 'Returned', label: 'Returned' },
                { value: 'Overdue', label: 'Overdue' },
              ]}
            />
            <Button icon={<Filter size={18} />}>Filter</Button>
          </Space>
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredIssues} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          className="border border-gray-100 rounded-lg overflow-hidden"
        />
      </Card>

      {/* Issue Book Modal */}
      <Modal
        title="Issue Book to Member"
        open={isIssueModalOpen}
        onCancel={() => {
          setIsIssueModalOpen(false);
          issueForm.resetFields();
        }}
        onOk={() => issueForm.submit()}
        width={600}
      >
        <Form
          form={issueForm}
          layout="vertical"
          onFinish={handleIssueBook}
          className="mt-4"
          initialValues={{
            issueDate: dayjs(),
            dueDate: dayjs().add(14, 'day')
          }}
        >
          <Form.Item name="memberId" label="Select Member" rules={[{ required: true }]}>
            <Select 
              showSearch
              placeholder="Search member by name or ID"
              optionFilterProp="children"
              options={mockLibraryMembers.map(m => ({ value: m.id, label: `${m.name} (${m.type})` }))}
            />
          </Form.Item>
          <Form.Item name="bookId" label="Select Book" rules={[{ required: true }]}>
            <Select 
              showSearch
              placeholder="Search book by title or ISBN"
              optionFilterProp="children"
              options={mockBooks.filter(b => b.availableCopies > 0).map(b => ({ value: b.id, label: `${b.title} [ISBN: ${b.isbn}]` }))}
            />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="issueDate" label="Issue Date" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="dueDate" label="Due Date" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Alert 
            message="Borrowing Policy" 
            description="Students can borrow up to 3 books for 14 days. Teachers can borrow up to 10 books for 30 days."
            type="info"
            showIcon
            className="mt-2"
          />
        </Form>
      </Modal>

      {/* Return Book Modal */}
      <Modal
        title="Return Book Confirmation"
        open={isReturnModalOpen}
        onCancel={() => setIsReturnModalOpen(false)}
        onOk={confirmReturn}
        okText="Confirm Return"
        okButtonProps={{ className: 'bg-green-600 border-green-600' }}
      >
        {selectedIssue && (
          <div className="py-4 space-y-4">
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
              <BookOpen size={32} className="text-blue-500" />
              <div>
                <h4 className="font-bold">{selectedIssue.bookTitle}</h4>
                <p className="text-sm text-gray-500">Borrowed by: {selectedIssue.memberName}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Due Date</p>
                <p className="font-medium">{selectedIssue.dueDate}</p>
              </div>
              <div>
                <p className="text-gray-400">Return Date</p>
                <p className="font-medium">{dayjs().format('YYYY-MM-DD')}</p>
              </div>
            </div>

            {selectedIssue.status === 'Overdue' && (
              <Alert 
                message="Overdue Fine" 
                description={`A fine of Rs. ${selectedIssue.fineAmount} has been calculated for this return.`}
                type="warning"
                showIcon
              />
            )}

            <Divider className="my-2" />
            <p className="text-xs text-gray-400 italic">By confirming, the book copy will be marked as available in the inventory.</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default IssueReturn;
