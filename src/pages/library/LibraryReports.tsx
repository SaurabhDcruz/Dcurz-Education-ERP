import React from 'react';
import { Card, Row, Col, Statistic, Table, Tag, Button, Space, DatePicker, Select, Divider } from 'antd';
import { BookOpen, Users, AlertCircle, TrendingUp, Download, Calendar, Filter, FileText, ChevronRight } from 'lucide-react';
import { mockBooks, mockLibraryMembers, mockBookIssues, mostBorrowedBooks } from '../../services/mockData';
import ChartWrapper from '../../components/ChartWrapper';

const LibraryReports: React.FC = () => {
  const { RangePicker } = DatePicker;

  // Mock data for charts
  const categoryData = [
    { name: 'Academic', value: 45 },
    { name: 'Fiction', value: 25 },
    { name: 'Non-Fiction', value: 15 },
    { name: 'Reference', value: 10 },
    { name: 'Magazine', value: 5 },
  ];

  const circulationData = [
    { month: 'Jan', issued: 120, returned: 110 },
    { month: 'Feb', issued: 150, returned: 140 },
    { month: 'Mar', issued: 180, returned: 160 },
    { month: 'Apr', issued: 200, returned: 190 },
    { month: 'May', issued: 170, returned: 165 },
    { month: 'Jun', issued: 140, returned: 135 },
  ];

  const topBooks = [
    { title: 'Advanced Mathematics', count: 45, category: 'Academic' },
    { title: 'The Great Gatsby', count: 32, category: 'Fiction' },
    { title: 'Physics for Scientists', count: 28, category: 'Academic' },
    { title: 'To Kill a Mockingbird', count: 25, category: 'Fiction' },
    { title: 'World History', count: 22, category: 'Academic' },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Library Reports & Analytics</h2>
          <p className="text-gray-500">Monitor library circulation, inventory and member engagement</p>
        </div>
        <Space>
          <RangePicker />
          <Button type="primary" icon={<Download size={18} />}>Export Reports</Button>
        </Space>
      </div>

      {/* Summary Statistics */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic 
              title="Total Books" 
              value={mockBooks.reduce((acc, b) => acc + b.totalCopies, 0)} 
              prefix={<BookOpen size={20} className="mr-2 text-blue-500" />} 
            />
            <div className="mt-2 text-xs text-gray-400">
              <span className="text-green-500 font-bold">+12</span> new books this month
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic 
              title="Active Members" 
              value={mockLibraryMembers.filter(m => m.status === 'Active').length} 
              prefix={<Users size={20} className="mr-2 text-green-500" />} 
            />
            <div className="mt-2 text-xs text-gray-400">
              <span className="text-green-500 font-bold">85%</span> of total registered
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic 
              title="Books Issued Today" 
              value={15} 
              prefix={<TrendingUp size={20} className="mr-2 text-purple-500" />} 
            />
            <div className="mt-2 text-xs text-gray-400">
              <span className="text-red-500 font-bold">-5%</span> compared to yesterday
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic 
              title="Overdue Books" 
              value={mockBookIssues.filter(i => i.status === 'Overdue').length} 
              prefix={<AlertCircle size={20} className="mr-2 text-red-500" />} 
              styles={{ content: { color: '#cf1322' } }}
            />
            <div className="mt-2 text-xs text-gray-400">
              Requires immediate follow-up
            </div>
          </Card>
        </Col>
      </Row>

      {/* Charts Section */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Monthly Circulation (Issue vs Return)" className="shadow-sm border-0 h-full">
            <ChartWrapper
              type="line"
              series={[
                { name: 'Issued', data: circulationData.map(d => d.issued) },
                { name: 'Returned', data: circulationData.map(d => d.returned) }
              ]}
              options={{
                xaxis: { categories: circulationData.map(d => d.month) },
                stroke: { curve: 'smooth', width: 3 },
                markers: { size: 5 }
              }}
              height={300}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Category Distribution" className="shadow-sm border-0 h-full">
            <ChartWrapper
              type="donut"
              series={categoryData.map(d => d.value)}
              options={{
                labels: categoryData.map(d => d.name),
                legend: { position: 'bottom' }
              }}
              height={300}
            />
          </Card>
        </Col>
      </Row>

      {/* Detailed Reports Table */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card 
            title="Most Borrowed Books (Top 5)" 
            className="shadow-sm border-0"
            extra={<Button type="link" icon={<ChevronRight size={16} />}>View All</Button>}
          >
            <ChartWrapper
              type="bar"
              series={[{ name: 'Issues', data: mostBorrowedBooks.map(d => d.count) }]}
              options={{
                xaxis: { categories: mostBorrowedBooks.map(d => d.title) },
                plotOptions: { bar: { borderRadius: 4, horizontal: true, barHeight: '60%' } }
              }}
              height={250}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card 
            title="Overdue Books List" 
            className="shadow-sm border-0"
            extra={<Button type="link" danger icon={<ChevronRight size={16} />}>Notify All</Button>}
          >
            <Table 
              rowKey="id"
              size="small"
              pagination={false}
              columns={[
                { title: 'Member', dataIndex: 'memberName', key: 'memberName' },
                { title: 'Book', dataIndex: 'bookTitle', key: 'bookTitle', ellipsis: true },
                { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', render: (date) => <span className="text-red-500">{date}</span> },
                { title: 'Fine', dataIndex: 'fineAmount', key: 'fineAmount', render: (fine) => <span className="font-bold">Rs. {fine}</span> },
              ]}
            />
          </Card>
        </Col>
      </Row>

      {/* Report Generation Section */}
      <Card title="Generate Custom Reports" className="shadow-sm border-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors flex items-start gap-4">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <FileText size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800">Circulation Report</h4>
              <p className="text-xs text-gray-500">Detailed list of all books issued and returned within a date range.</p>
            </div>
          </div>
          <div className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors flex items-start gap-4">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <Users size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800">Member Activity Report</h4>
              <p className="text-xs text-gray-500">Analysis of member borrowing patterns and fine history.</p>
            </div>
          </div>
          <div className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors flex items-start gap-4">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <BookOpen size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800">Inventory Status Report</h4>
              <p className="text-xs text-gray-500">Complete list of books with their current status, location and condition.</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LibraryReports;
