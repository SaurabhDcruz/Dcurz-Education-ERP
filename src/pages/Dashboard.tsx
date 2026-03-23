import React from 'react';
import { Card, Row, Col, Avatar, Tag } from 'antd';
import { Users, UserSquare2, GraduationCap, Wallet, ArrowUp, ArrowDown } from 'lucide-react';
import { 
  dashboardStats, 
  attendanceData, 
  enrollmentTrendData, 
  feeCollectionOverview, 
  examPerformanceData, 
  genderRatioData, 
  monthlyRevenueTrend 
} from '../services/mockData';
import ChartWrapper from '../components/ChartWrapper';

const Dashboard: React.FC = () => {
  const stats = [
    { title: 'Total Students', value: dashboardStats.totalStudents, icon: <Users className="text-blue-500" />, trend: '+12%', up: true },
    { title: 'Total Teachers', value: dashboardStats.totalTeachers, icon: <UserSquare2 className="text-green-500" />, trend: '+2', up: true },
    { title: 'Total Staff', value: dashboardStats.totalStaff, icon: <GraduationCap className="text-purple-500" />, trend: '0%', up: true },
    { title: 'Fee Collection', value: `$${dashboardStats.revenue.toLocaleString()}`, icon: <Wallet className="text-orange-500" />, trend: '-5%', up: false },
  ];

  const recentActivities = [
    { id: 1, user: 'Admin', action: 'Added new student', target: 'Alice Johnson', time: '2 hours ago' },
    { id: 2, user: 'John Doe', action: 'Marked attendance for', target: 'Class 10A', time: '3 hours ago' },
    { id: 3, user: 'System', action: 'Generated fee receipts for', target: 'March 2024', time: '5 hours ago' },
    { id: 4, user: 'Sarah Wilson', action: 'Uploaded syllabus for', target: 'Physics', time: '1 day ago' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      
      <Row gutter={[16, 16]}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card variant="borderless" className="shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  <div className={`flex items-center mt-2 text-xs ${stat.up ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                    <span className="ml-1 font-semibold">{stat.trend}</span>
                    <span className="ml-1 text-gray-400">from last month</span>
                  </div>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  {stat.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Student Enrollment Trend" variant="borderless" className="shadow-sm">
            <ChartWrapper
              type="area"
              series={[
                { name: 'Current Year', data: enrollmentTrendData.map(d => d.currentYear) },
                { name: 'Last Year', data: enrollmentTrendData.map(d => d.lastYear) }
              ]}
              options={{
                xaxis: { categories: enrollmentTrendData.map(d => d.month) },
                stroke: { curve: 'smooth', width: 2 },
                fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.45, opacityTo: 0.05 } }
              }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Fee Collection Overview" variant="borderless" className="shadow-sm h-full">
            <ChartWrapper
              type="donut"
              series={feeCollectionOverview.map(d => d.value)}
              options={{
                labels: feeCollectionOverview.map(d => d.label),
                plotOptions: { pie: { donut: { size: '70%' } } },
                legend: { position: 'bottom' }
              }}
              height={320}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} lg={8}>
          <Card title="Attendance Overview" variant="borderless" className="shadow-sm">
            <ChartWrapper
              type="radialBar"
              series={[dashboardStats.attendanceRate]}
              options={{
                plotOptions: {
                  radialBar: {
                    hollow: { size: '70%' },
                    dataLabels: {
                      name: { show: false },
                      value: { fontSize: '22px', show: true, formatter: (val) => `${val}%` }
                    }
                  }
                },
                labels: ['Attendance']
              }}
              height={250}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} lg={16}>
          <Card title="Exam Performance Distribution" variant="borderless" className="shadow-sm">
            <ChartWrapper
              type="bar"
              series={[{ name: 'Average Marks', data: examPerformanceData.map(d => d.average) }]}
              options={{
                xaxis: { categories: examPerformanceData.map(d => d.class) },
                plotOptions: { bar: { borderRadius: 4, columnWidth: '50%' } }
              }}
              height={250}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card title="Gender Ratio" variant="borderless" className="shadow-sm">
            <ChartWrapper
              type="pie"
              series={genderRatioData.map(d => d.value)}
              options={{
                labels: genderRatioData.map(d => d.label),
                legend: { position: 'bottom' }
              }}
              height={250}
            />
          </Card>
        </Col>
        <Col xs={24} lg={16}>
          <Card title="Monthly Revenue Trend" variant="borderless" className="shadow-sm">
            <ChartWrapper
              type="line"
              series={[{ name: 'Revenue', data: monthlyRevenueTrend.map(d => d.revenue) }]}
              options={{
                xaxis: { categories: monthlyRevenueTrend.map(d => d.month) },
                stroke: { width: 3, curve: 'smooth' },
                markers: { size: 4 }
              }}
              height={250}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Recent Activities" variant="borderless" className="shadow-sm h-full">
            <div className="space-y-4">
              {recentActivities.map((item, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                  <Avatar src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.user}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.user}</p>
                    <div className="text-xs">
                      <span className="text-gray-500">{item.action}</span>{' '}
                      <span className="font-medium text-blue-600">{item.target}</span>
                      <p className="text-gray-400 mt-1">{item.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Upcoming Events" variant="borderless" className="shadow-sm h-full">
            <div className="space-y-4">
              {[
                { date: '25 Mar', title: 'Annual Sports Day', type: 'Event' },
                { date: '28 Mar', title: 'Parent Teacher Meeting', type: 'Meeting' },
                { date: '02 Apr', title: 'Final Examination Starts', type: 'Exam' },
              ].map((event, i) => (
                <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-center min-w-[60px]">
                    <p className="text-xs font-bold leading-none">{event.date.split(' ')[0]}</p>
                    <p className="text-[10px] uppercase">{event.date.split(' ')[1]}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{event.title}</p>
                    <Tag color="blue" className="mt-1">{event.type}</Tag>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
