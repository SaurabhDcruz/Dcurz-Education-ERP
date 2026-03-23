import React from 'react';
import { Card, Row, Col, Statistic, Table, Tag, Button, Space, DatePicker, Select, Divider, Progress } from 'antd';
import { Bus, Users, AlertCircle, TrendingUp, Download, Calendar, Filter, FileText, ChevronRight, MapPin, Fuel, Wrench, ShieldCheck } from 'lucide-react';
import { mockRoutes, mockVehicles, mockDrivers, mockAllocations, routeWiseStudentDistribution, maintenanceCostTrend } from '../../services/mockData';
import ChartWrapper from '../../components/ChartWrapper';

const TransportReports: React.FC = () => {
  const { RangePicker } = DatePicker;

  const fuelConsumptionData = [
    { month: 'Jan', diesel: 450, cng: 200 },
    { month: 'Feb', diesel: 480, cng: 210 },
    { month: 'Mar', diesel: 420, cng: 190 },
    { month: 'Apr', diesel: 500, cng: 230 },
    { month: 'May', diesel: 460, cng: 215 },
    { month: 'Jun', diesel: 440, cng: 205 },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Transport Reports & Analytics</h2>
          <p className="text-gray-500">Monitor fleet performance, route efficiency and maintenance costs</p>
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
              title="Total Vehicles" 
              value={mockVehicles.length} 
              prefix={<Bus size={20} className="mr-2 text-blue-500" />} 
            />
            <div className="mt-2 text-xs text-gray-400">
              <span className="text-green-500 font-bold">100%</span> operational status
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic 
              title="Students Enrolled" 
              value={mockAllocations.length} 
              prefix={<Users size={20} className="mr-2 text-green-500" />} 
            />
            <div className="mt-2 text-xs text-gray-400">
              Across <span className="text-blue-500 font-bold">{mockRoutes.length}</span> active routes
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic 
              title="Monthly Revenue" 
              value={mockAllocations.reduce((acc, a) => acc + a.fee, 0)} 
              prefix={<span className="mr-2 text-purple-500 font-bold">Rs.</span>} 
            />
            <div className="mt-2 text-xs text-gray-400">
              <span className="text-green-500 font-bold">+8%</span> from last month
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0">
            <Statistic 
              title="Maintenance Cost" 
              value={14000} 
              prefix={<Wrench size={20} className="mr-2 text-red-500" />} 
              styles={{ content: { color: '#cf1322' } }}
            />
            <div className="mt-2 text-xs text-gray-400">
              Current month expenditure
            </div>
          </Card>
        </Col>
      </Row>

      {/* Charts Section */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Route Occupancy (Students vs Capacity)" className="shadow-sm border-0 h-full">
            <ChartWrapper
              type="bar"
              series={[
                { name: 'Enrolled', data: routeWiseStudentDistribution.map(d => d.students) },
                { name: 'Capacity', data: routeWiseStudentDistribution.map(d => d.capacity) }
              ]}
              options={{
                xaxis: { categories: routeWiseStudentDistribution.map(d => d.route) },
                plotOptions: { bar: { borderRadius: 4, horizontal: true, barHeight: '70%' } }
              }}
              height={300}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Maintenance Expenditure Trend" className="shadow-sm border-0 h-full">
            <ChartWrapper
              type="area"
              series={[{ name: 'Cost (Rs.)', data: maintenanceCostTrend.map(d => d.cost) }]}
              options={{
                xaxis: { categories: maintenanceCostTrend.map(d => d.month) },
                stroke: { curve: 'smooth', width: 3 },
                fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.3 } },
                colors: ['#ff4d4f']
              }}
              height={300}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Fuel Consumption Analysis (Liters)" className="shadow-sm border-0">
            <ChartWrapper
              type="line"
              series={[
                { name: 'Diesel (L)', data: fuelConsumptionData.map(d => d.diesel) },
                { name: 'CNG (kg)', data: fuelConsumptionData.map(d => d.cng) }
              ]}
              options={{
                xaxis: { categories: fuelConsumptionData.map(d => d.month) },
                stroke: { curve: 'smooth', width: 3 },
                markers: { size: 5 }
              }}
              height={300}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Vehicle Utilization" className="shadow-sm border-0 h-full">
            <ChartWrapper
              type="radialBar"
              series={[85]}
              options={{
                plotOptions: {
                  radialBar: {
                    hollow: { size: '70%' },
                    dataLabels: {
                      name: { show: false },
                      value: { fontSize: '22px', fontWeight: 'bold', show: true }
                    }
                  }
                },
                labels: ['Utilization']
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
            title="Upcoming Maintenance Schedule" 
            className="shadow-sm border-0"
            extra={<Button type="link" icon={<ChevronRight size={16} />}>View All</Button>}
          >
            <Table 
              rowKey="vehicle"
              size="small"
              dataSource={[
                { vehicle: 'AB-123-CD', type: 'Oil Change', date: '2024-04-10', priority: 'High' },
                { vehicle: 'XY-987-ZW', type: 'Tire Rotation', date: '2024-04-15', priority: 'Medium' },
                { vehicle: 'MN-456-OP', type: 'Fitness Check', date: '2024-04-20', priority: 'High' },
              ]}
              pagination={false}
              columns={[
                { title: 'Vehicle', dataIndex: 'vehicle', key: 'vehicle' },
                { title: 'Service', dataIndex: 'type', key: 'type' },
                { title: 'Due Date', dataIndex: 'date', key: 'date' },
                { title: 'Priority', dataIndex: 'priority', key: 'priority', render: (p) => <Tag color={p === 'High' ? 'red' : 'orange'}>{p}</Tag> },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card 
            title="Compliance Expiry Alerts" 
            className="shadow-sm border-0"
            extra={<Button type="link" danger icon={<ChevronRight size={16} />}>Renew All</Button>}
          >
            <Table 
              rowKey="vehicle"
              size="small"
              dataSource={[
                { vehicle: 'AB-123-CD', doc: 'Insurance', expiry: '2024-04-05', days: 12 },
                { vehicle: 'XY-987-ZW', doc: 'PUC', expiry: '2024-03-30', days: 6 },
                { vehicle: 'MN-456-OP', doc: 'Fitness', expiry: '2024-04-15', days: 22 },
              ]}
              pagination={false}
              columns={[
                { title: 'Vehicle', dataIndex: 'vehicle', key: 'vehicle' },
                { title: 'Document', dataIndex: 'doc', key: 'doc' },
                { title: 'Expiry', dataIndex: 'expiry', key: 'expiry', render: (date) => <span className="text-red-500 font-medium">{date}</span> },
                { title: 'Days Left', dataIndex: 'days', key: 'days', render: (days) => <Tag color={days < 10 ? 'red' : 'orange'}>{days} days</Tag> },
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
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800">Route Efficiency Report</h4>
              <p className="text-xs text-gray-500">Analysis of route distance, student count and estimated vs actual travel time.</p>
            </div>
          </div>
          <div className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors flex items-start gap-4">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800">Fleet Compliance Report</h4>
              <p className="text-xs text-gray-500">Complete status of all vehicle documents, insurance and fitness certificates.</p>
            </div>
          </div>
          <div className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors flex items-start gap-4">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <Fuel size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800">Operational Expense Report</h4>
              <p className="text-xs text-gray-500">Breakdown of fuel costs, maintenance expenditure and driver salaries.</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TransportReports;
