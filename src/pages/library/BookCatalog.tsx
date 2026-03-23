import React, { useState } from 'react';
import { Table, Button, Input, Space, Tag, Card, Modal, Form, Select, InputNumber, Row, Col, App, Tooltip } from 'antd';
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, QrCode, BookOpen } from 'lucide-react';
import { mockBooks } from '../../services/mockData';
import { Book } from '../../types';

const BookCatalog: React.FC = () => {
  const { message, modal } = App.useApp();
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState<string | undefined>(undefined);

  const columns = [
    { 
      title: 'ISBN', 
      dataIndex: 'isbn', 
      key: 'isbn', 
      width: 150,
      fixed: 'left' as const 
    },
    { 
      title: 'Title', 
      dataIndex: 'title', 
      key: 'title', 
      width: 200,
      fixed: 'left' as const,
      render: (text: string) => <span className="font-medium">{text}</span>
    },
    { 
      title: 'Author(s)', 
      dataIndex: 'authors', 
      key: 'authors', 
      width: 180,
      render: (authors: string[]) => authors.join(', ')
    },
    { 
      title: 'Category', 
      dataIndex: 'category', 
      key: 'category', 
      width: 120,
      render: (cat: string) => <Tag color="blue">{cat}</Tag>
    },
    { 
      title: 'Available', 
      key: 'available', 
      width: 120,
      render: (_: any, record: Book) => (
        <span className={record.availableCopies === 0 ? 'text-red-500 font-bold' : ''}>
          {record.availableCopies} / {record.totalCopies}
        </span>
      )
    },
    { 
      title: 'Location', 
      dataIndex: 'location', 
      key: 'location', 
      width: 120 
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Available' ? 'green' : 'red'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 180,
      fixed: 'right' as const,
      render: (_: any, record: Book) => (
        <Space size="middle">
          <Tooltip title="View Details">
            <Button 
              type="text" 
              size="small" 
              icon={<Eye size={16} className="text-blue-500" />} 
              onClick={() => handleView(record)}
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
          <Tooltip title="QR Code">
            <Button 
              type="text" 
              size="small" 
              icon={<QrCode size={16} className="text-purple-500" />} 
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

  const handleView = (book: Book) => {
    setSelectedBook(book);
    setIsViewModalOpen(true);
  };

  const handleEdit = (book: Book) => {
    setSelectedBook(book);
    form.setFieldsValue({
      ...book,
      authors: book.authors.join(', '),
      tags: book.tags?.join(', ')
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to delete this book?',
      content: 'This action will remove the book from the catalog.',
      okText: 'Yes, Delete',
      okType: 'danger',
      onOk() {
        setBooks(books.filter(b => b.id !== id));
        message.success('Book deleted successfully');
      },
    });
  };

  const handleSaveBook = (values: any) => {
    const authorsArray = values.authors.split(',').map((a: string) => a.trim());
    const tagsArray = values.tags ? values.tags.split(',').map((t: string) => t.trim()) : [];

    if (selectedBook) {
      setBooks(books.map(b => b.id === selectedBook.id ? { 
        ...b, 
        ...values, 
        authors: authorsArray,
        tags: tagsArray,
        availableCopies: b.availableCopies + (values.totalCopies - b.totalCopies)
      } : b));
      message.success('Book updated successfully');
    } else {
      const newBook: Book = {
        id: Math.random().toString(36).substr(2, 9),
        ...values,
        authors: authorsArray,
        tags: tagsArray,
        availableCopies: values.totalCopies,
        status: 'Available',
        condition: 'New'
      };
      setBooks([...books, newBook]);
      message.success('Book added to catalog');
    }
    setIsModalOpen(false);
    setSelectedBook(null);
    form.resetFields();
  };

  const filteredBooks = books.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(searchText.toLowerCase()) ||
      b.isbn.toLowerCase().includes(searchText.toLowerCase()) ||
      b.authors.some(a => a.toLowerCase().includes(searchText.toLowerCase()));
    const matchesCategory = filterCategory ? b.category === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Book Catalog</h2>
          <p className="text-gray-500">Manage library books, inventory and discovery</p>
        </div>
        <Space>
          <Button icon={<Download size={18} />}>Export</Button>
          <Button 
            type="primary" 
            icon={<Plus size={18} />} 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2"
          >
            Add New Book
          </Button>
        </Space>
      </div>

      <Card className="shadow-sm border-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Input
            placeholder="Search by title, author, or ISBN..."
            prefix={<Search size={18} className="text-gray-400" />}
            className="max-w-md"
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Space>
            <Select 
              placeholder="Filter by Category" 
              style={{ width: 180 }} 
              allowClear
              onChange={(value) => setFilterCategory(value)}
              options={[
                { value: 'Academic', label: 'Academic' },
                { value: 'Fiction', label: 'Fiction' },
                { value: 'Non-Fiction', label: 'Non-Fiction' },
                { value: 'Reference', label: 'Reference' },
                { value: 'Magazine', label: 'Magazine' },
              ]}
            />
            <Button icon={<Filter size={18} />}>Advanced Filters</Button>
          </Space>
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredBooks} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
          className="border border-gray-100 rounded-lg overflow-hidden"
        />
      </Card>

      {/* Add/Edit Book Modal */}
      <Modal
        title={selectedBook ? "Edit Book Details" : "Add New Book to Catalog"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedBook(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveBook}
          className="mt-4"
        >
          <Row gutter={16}>
            <Col span={16}>
              <Form.Item name="title" label="Book Title" rules={[{ required: true }]}>
                <Input placeholder="Enter book title" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="isbn" label="ISBN / Unique ID" rules={[{ required: true }]}>
                <Input placeholder="ISBN-13" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="authors" label="Author(s) (Comma separated)" rules={[{ required: true }]}>
                <Input placeholder="e.g. J.K. Rowling, Stephen King" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="publisher" label="Publisher" rules={[{ required: true }]}>
                <Input placeholder="Enter publisher name" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="year" label="Pub. Year" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} placeholder="2024" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="edition" label="Edition">
                <Input placeholder="e.g. 1st" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                <Select 
                  options={[
                    { value: 'Academic', label: 'Academic' },
                    { value: 'Fiction', label: 'Fiction' },
                    { value: 'Non-Fiction', label: 'Non-Fiction' },
                    { value: 'Reference', label: 'Reference' },
                    { value: 'Magazine', label: 'Magazine' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="language" label="Language" rules={[{ required: true }]}>
                <Input placeholder="English" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="totalCopies" label="Total Copies" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="location" label="Rack Location" rules={[{ required: true }]}>
                <Input placeholder="e.g. A-12" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="tags" label="Tags (Comma separated)">
                <Input placeholder="e.g. Science, Physics, Textbook" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="description" label="Description">
            <Input.TextArea rows={3} placeholder="Brief summary of the book..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* View Book Details Modal */}
      <Modal
        title="Book Information"
        open={isViewModalOpen}
        onCancel={() => setIsViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsViewModalOpen(false)}>Close</Button>
        ]}
        width={600}
      >
        {selectedBook && (
          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="w-32 h-44 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                <BookOpen size={48} className="text-gray-300" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800">{selectedBook.title}</h3>
                <p className="text-gray-500 italic">by {selectedBook.authors.join(', ')}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Tag color="blue">{selectedBook.category}</Tag>
                  <Tag color="purple">{selectedBook.language}</Tag>
                  <Tag color={selectedBook.status === 'Available' ? 'green' : 'red'}>{selectedBook.status}</Tag>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
                  <div><span className="text-gray-500">ISBN:</span> {selectedBook.isbn}</div>
                  <div><span className="text-gray-500">Year:</span> {selectedBook.year}</div>
                  <div><span className="text-gray-500">Publisher:</span> {selectedBook.publisher}</div>
                  <div><span className="text-gray-500">Edition:</span> {selectedBook.edition}</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-sm font-bold uppercase text-gray-500 mb-2">Inventory Details</h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-gray-400">Total Copies</p>
                  <p className="text-lg font-bold">{selectedBook.totalCopies}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Available</p>
                  <p className="text-lg font-bold text-green-600">{selectedBook.availableCopies}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Location</p>
                  <p className="text-lg font-bold">{selectedBook.location}</p>
                </div>
              </div>
            </div>

            {selectedBook.description && (
              <div>
                <h4 className="text-sm font-bold uppercase text-gray-500 mb-1">Description</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{selectedBook.description}</p>
              </div>
            )}

            {selectedBook.tags && selectedBook.tags.length > 0 && (
              <div>
                <h4 className="text-sm font-bold uppercase text-gray-500 mb-2">Tags</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedBook.tags.map(tag => <Tag key={tag} className="m-0">{tag}</Tag>)}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default BookCatalog;
