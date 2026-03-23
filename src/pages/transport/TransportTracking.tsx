import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Table, Tag, Button, Space, Input, Select, Divider, Progress, Avatar, Badge, Tooltip } from 'antd';
import { Bus, User, Phone, Navigation, Clock, MapPin, AlertCircle, CheckCircle2, MoreVertical, Search, Filter, Play, Pause, RotateCcw, Plus } from 'lucide-react';
import { mockRoutes, mockVehicles, mockDrivers } from '../../services/mockData';

const TransportTracking: React.FC = () => {
  const [activeRoutes, setActiveRoutes] = useState(mockRoutes.map(r => ({
    ...r,
    currentLocation: r.stops[0].name,
    nextStop: r.stops[1].name,
    eta: '12 mins',
    status: 'On Route' as const,
    speed: 35,
    lastUpdate: 'Just now'
  })));

  const [selectedRoute, setSelectedRoute] = useState(activeRoutes[0]);

  // Mock real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoutes(prev => prev.map(r => ({
        ...r,
        speed: Math.floor(Math.random() * (45 - 20 + 1)) + 20,
        lastUpdate: 'Just now'
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Live Transport Tracking</h2>
          <p className="text-gray-500">Real-time monitoring of school fleet and route progress</p>
        </div>
        <Space>
          <Badge status="processing" text="Live Updates Active" className="mr-4" />
          <Button icon={<RotateCcw size={18} />}>Refresh All</Button>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        {/* Left Panel: Route List */}
        <Col xs={24} lg={8}>
          <Card className="shadow-sm border-0 h-full" styles={{ body: { padding: 0 } }}>
            <div className="p-4 border-b border-gray-100">
              <Input 
                placeholder="Search route or vehicle..." 
                prefix={<Search size={18} className="text-gray-400" />}
              />
            </div>
            <div className="max-h-[600px] overflow-y-auto">
              {activeRoutes.map(route => (
                <div 
                  key={route.id}
                  className={`p-4 border-b border-gray-50 cursor-pointer transition-colors hover:bg-blue-50 ${selectedRoute.id === route.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''}`}
                  onClick={() => setSelectedRoute(route)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <Tag color="blue" className="m-0 font-bold">{route.routeNumber}</Tag>
                      <h4 className="font-bold text-gray-800">{route.routeName}</h4>
                    </div>
                    <Tag color="green" className="m-0 text-[10px]">ON TIME</Tag>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-500">
                      <MapPin size={14} />
                      <span>Current: <span className="text-gray-800 font-medium">{route.currentLocation}</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Clock size={14} />
                      <span>Next: <span className="text-gray-800 font-medium">{route.nextStop}</span> ({route.eta})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* Right Panel: Map Mockup & Details */}
        <Col xs={24} lg={16}>
          <div className="space-y-4">
            {/* Map Mockup */}
            <Card className="shadow-sm border-0 bg-gray-100 h-[400px] relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i14!2i8413!3i5385!2m3!1e0!2sm!3i624103126!3m8!2sen!3sus!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!5f2!23i1301875')] bg-cover"></div>
              <div className="relative z-10 text-center space-y-4">
                <div className="p-4 bg-white rounded-full shadow-lg inline-block animate-bounce">
                  <Bus size={32} className="text-blue-500" />
                </div>
                <div className="bg-white px-4 py-2 rounded-lg shadow-md">
                  <p className="font-bold text-gray-800">{selectedRoute.routeName}</p>
                  <p className="text-xs text-gray-500">Moving at {selectedRoute.speed} km/h</p>
                </div>
              </div>
              
              {/* Map Controls */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                <Button icon={<Plus size={18} />} className="shadow-md" />
                <Button icon={<span className="font-bold">-</span>} className="shadow-md" />
                <Button icon={<Navigation size={18} />} type="primary" className="shadow-md" />
              </div>
            </Card>

            {/* Vehicle & Driver Details */}
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Card size="small" className="shadow-sm border-0">
                  <div className="flex items-center gap-4">
                    <Avatar size={48} icon={<User size={24} />} className="bg-blue-100 text-blue-500" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-400 uppercase font-bold">Driver on Duty</p>
                      <h4 className="font-bold text-gray-800">{mockDrivers.find(d => d.id === selectedRoute.driverId)?.name || 'N/A'}</h4>
                      <Button type="link" size="small" icon={<Phone size={14} />} className="p-0 h-auto">Call Driver</Button>
                    </div>
                  </div>
                </Card>
              </Col>
              <Col span={12}>
                <Card size="small" className="shadow-sm border-0">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gray-100 text-gray-500 rounded-lg">
                      <Bus size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-400 uppercase font-bold">Vehicle Info</p>
                      <h4 className="font-bold text-gray-800">{mockVehicles.find(v => v.id === selectedRoute.vehicleId)?.vehicleNumber || 'N/A'}</h4>
                      <p className="text-xs text-gray-500">Capacity: 45/50 Seats</p>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>

            {/* Route Progress */}
            <Card title="Route Progress" size="small" className="shadow-sm border-0">
              <div className="px-4 py-2">
                <Progress 
                  percent={65} 
                  status="active" 
                  strokeColor={{ '0%': '#108ee9', '100%': '#87d068' }}
                  format={() => '65% Complete'}
                />
                <div className="mt-4 flex justify-between text-xs text-gray-400 uppercase font-bold">
                  <span>{selectedRoute.startPoint}</span>
                  <span>{selectedRoute.endPoint}</span>
                </div>
              </div>
            </Card>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default TransportTracking;
