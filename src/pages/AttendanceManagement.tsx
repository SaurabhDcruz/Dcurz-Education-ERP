import React, { useState } from 'react';
import { Table, Button, Tag, Space, Card, Row, Col, Statistic, Progress } from 'antd';
import { CalendarCheck, Users, Clock, CheckCircle2, XCircle, BarChart3 } from 'lucide-react';
import { mockStudents, dailyAttendanceTrend, classWiseAttendanceComparison } from '../services/mockData';
import ChartWrapper from '../components/ChartWrapper';

const AttendanceManagement: React.FC = () => {
  const [showReports, setShowReports] = useState(false);
  const [attendance, setAttendance] = useState<Record<string, string>>(
    mockStudents.reduce((acc, s) => ({ ...acc, [s.id]: 'Present' }), {})
  );

  const columns = [
    { title: 'Admission No', dataIndex: 'admissionNo', key: 'admissionNo', width: 120, fixed: 'left' as const },
    { title: 'Name', dataIndex: 'name', key: 'name', width: 180 },
    { title: 'Class', dataIndex: 'class', key: 'class', width: 100, render: (t: any, r: any) => `${t}${r.section}` },
    { title: 'Roll No', dataIndex: 'rollNo', key: 'rollNo', width: 100 },
    {
      title: 'Status',
      key: 'status',
      width: 250,
      fixed: 'right' as const,
      render: (_: any, record: any) => (
        <Space>
          <Button 
            type={attendance[record.id] === 'Present' ? 'primary' : 'default'}
            size="small"
            onClick={() => setAttendance({ ...attendance, [record.id]: 'Present' })}
            className={attendance[record.id] === 'Present' ? 'bg-green-500 border-green-500' : ''}
          >
            Present
          </Button>
          <Button 
            type={attendance[record.id] === 'Absent' ? 'primary' : 'default'}
            size="small"
            danger
            onClick={() => setAttendance({ ...attendance, [record.id]: 'Absent' })}
          >
            Absent
          </Button>
          <Button 
            type={attendance[record.id] === 'Late' ? 'primary' : 'default'}
            size="small"
            onClick={() => setAttendance({ ...attendance, [record.id]: 'Late' })}
            className={attendance[record.id] === 'Late' ? 'bg-orange-500 border-orange-500' : ''}
          >
            Late
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Daily Attendance</h2>
        <div className="flex items-center gap-4">
          <Button 
            icon={<BarChart3 size={18} />} 
            onClick={() => setShowReports(!showReports)}
          >
            {showReports ? 'Hide Analytics' : 'Show Analytics'}
          </Button>
          <div className="text-right">
            <p className="text-sm text-gray-500">Date: {new Date().toLocaleDateString()}</p>
            <p className="text-xs font-semibold text-blue-600">Class: 10A</p>
          </div>
        </div>
      </div>

      {showReports && (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={16}>
            <Card title="Daily Attendance Trend (Last 30 Days)" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="line"
                series={[{ name: 'Attendance %', data: dailyAttendanceTrend.map(d => d.percentage) }]}
                options={{
                  xaxis: { categories: dailyAttendanceTrend.map(d => d.date.split('-')[2]), title: { text: 'Day of Month' } },
                  stroke: { curve: 'smooth', width: 3 },
                  markers: { size: 4 }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Monthly Summary" variant="borderless" className="shadow-sm h-full">
              <ChartWrapper
                type="radialBar"
                series={[92, 85, 78]}
                options={{
                  plotOptions: {
                    radialBar: {
                      dataLabels: {
                        name: { fontSize: '16px' },
                        value: { fontSize: '14px' },
                        total: { show: true, label: 'Overall', formatter: () => '85%' }
                      }
                    }
                  },
                  labels: ['Class 10A', 'Class 10B', 'Class 10C']
                }}
                height={320}
              />
            </Card>
          </Col>
          <Col xs={24}>
            <Card title="Class-wise Attendance Comparison" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[
                  { name: 'Present', data: classWiseAttendanceComparison.map(d => d.present) },
                  { name: 'Absent', data: classWiseAttendanceComparison.map(d => d.absent) }
                ]}
                options={{
                  xaxis: { categories: classWiseAttendanceComparison.map(d => d.class) },
                  plotOptions: { bar: { borderRadius: 4, columnWidth: '50%' } }
                }}
                height={300}
              />
            </Card>
          </Col>
        </Row>
      )}

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card className="shadow-sm" variant="borderless">
            <Statistic 
              title="Total Students" 
              value={mockStudents.length} 
              prefix={<Users size={20} className="mr-2 text-blue-500" />} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="shadow-sm" variant="borderless">
            <Statistic 
              title="Present Today" 
              value={Object.values(attendance).filter(v => v === 'Present').length} 
              prefix={<CheckCircle2 size={20} className="mr-2 text-green-500" />} 
              styles={{ content: { color: '#3f8600' } }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="shadow-sm" variant="borderless">
            <Statistic 
              title="Absent Today" 
              value={Object.values(attendance).filter(v => v === 'Absent').length} 
              prefix={<XCircle size={20} className="mr-2 text-red-500" />} 
              styles={{ content: { color: '#cf1322' } }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Mark Attendance" className="shadow-sm" variant="borderless">
        <Table 
          columns={columns} 
          dataSource={mockStudents} 
          rowKey="id" 
          pagination={false}
          scroll={{ x: 800 }}
        />
        <div className="mt-6 flex justify-end">
          <Button type="primary" size="large" className="px-10">Save Attendance</Button>
        </div>
      </Card>
    </div>
  );
};

export default AttendanceManagement;
