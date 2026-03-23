import React, { useState } from 'react';
import { Table, Tag, Button, Card, Row, Col, Statistic, Progress } from 'antd';
import { Wallet, CreditCard, Clock, AlertCircle, BarChart3 } from 'lucide-react';
import { mockFees, monthlyCollectionVsTarget, feeTypeDistribution, outstandingDuesByClass } from '../services/mockData';
import ChartWrapper from '../components/ChartWrapper';

const FeeManagement: React.FC = () => {
  const [showReports, setShowReports] = useState(false);
  const columns = [
    { title: 'Student Name', dataIndex: 'studentName', key: 'studentName', width: 180, fixed: 'left' as const },
    { title: 'Fee Type', dataIndex: 'type', key: 'type', width: 150 },
    { 
      title: 'Amount', 
      dataIndex: 'amount', 
      key: 'amount',
      width: 120,
      render: (val: number) => `$${val.toLocaleString()}`
    },
    { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', width: 120 },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'Paid' ? 'green' : status === 'Unpaid' ? 'red' : 'orange'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 120,
      fixed: 'right' as const,
      render: (_: any, record: any) => (
        <Button type="link" disabled={record.status === 'Paid'}>
          Collect Fee
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Fee Management</h2>
        <Button 
          icon={<BarChart3 size={18} />} 
          onClick={() => setShowReports(!showReports)}
        >
          {showReports ? 'Hide Analytics' : 'Show Analytics'}
        </Button>
      </div>

      {showReports && (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={12}>
            <Card title="Monthly Collection vs Target" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[
                  { name: 'Collection', data: monthlyCollectionVsTarget.map(d => d.collection) },
                  { name: 'Target', data: monthlyCollectionVsTarget.map(d => d.target) }
                ]}
                options={{
                  xaxis: { categories: monthlyCollectionVsTarget.map(d => d.month) },
                  plotOptions: { bar: { borderRadius: 4, columnWidth: '60%' } },
                  dataLabels: { enabled: false }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card title="Fee Type Distribution" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="pie"
                series={feeTypeDistribution.map(d => d.amount)}
                options={{
                  labels: feeTypeDistribution.map(d => d.type),
                  legend: { position: 'bottom' }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24}>
            <Card title="Outstanding Dues by Class" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[{ name: 'Outstanding Amount', data: outstandingDuesByClass.map(d => d.amount) }]}
                options={{
                  xaxis: { categories: outstandingDuesByClass.map(d => d.class) },
                  plotOptions: { bar: { borderRadius: 4, horizontal: true, barHeight: '60%' } },
                  colors: ['#ff4d4f']
                }}
                height={300}
              />
            </Card>
          </Col>
        </Row>
      )}

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={8} xl={6}>
          <Card className="shadow-sm" variant="borderless">
            <Statistic title="Total Collected" value={250000} prefix="$" />
            <Progress percent={75} size="small" status="active" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8} xl={6}>
          <Card className="shadow-sm" variant="borderless">
            <Statistic title="Total Outstanding" value={85000} prefix="$" styles={{ content: { color: '#cf1322' } }} />
            <Progress percent={25} size="small" status="exception" />
          </Card>
        </Col>
      </Row>

      <Card title="Fee Collection History" className="shadow-sm" variant="borderless">
        <Table 
          columns={columns} 
          dataSource={mockFees} 
          rowKey="id" 
          scroll={{ x: 800 }}
        />
      </Card>
    </div>
  );
};

export default FeeManagement;
