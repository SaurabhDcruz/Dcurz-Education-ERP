import React from 'react';
import { Card, Form, Input, Button, Row, Col, Divider, Switch, Select } from 'antd';
import { School, Globe, Mail, Phone, MapPin, Shield } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">System Settings</h2>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card title={<div className="flex items-center gap-2"><School size={18} /> School Information</div>} className="shadow-sm" variant="borderless">
            <Form layout="vertical">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="School Name" initialValue="EduSmart International School">
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="School Code" initialValue="EDUS-001">
                    <Input />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="Email Address" initialValue="info@edusmart.com">
                    <Input prefix={<Mail size={14} />} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Phone Number" initialValue="+1 234 567 890">
                    <Input prefix={<Phone size={14} />} />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item label="Address" initialValue="123 Education Lane, Knowledge City, State 54321">
                <Input.TextArea rows={3} />
              </Form.Item>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="Website" initialValue="www.edusmart.com">
                    <Input prefix={<Globe size={14} />} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Academic Year" initialValue="2024-2025">
                    <Select
                      options={[
                        { value: '2023-2024', label: '2023-2024' },
                        { value: '2024-2025', label: '2024-2025' },
                      ]}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Button type="primary">Save Changes</Button>
            </Form>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title={<div className="flex items-center gap-2"><Shield size={18} /> Security & Preferences</div>} className="shadow-sm" variant="borderless">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Two-Factor Authentication</p>
                  <p className="text-xs text-gray-500">Secure your account with 2FA</p>
                </div>
                <Switch />
              </div>
              <Divider className="my-2" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Email Notifications</p>
                  <p className="text-xs text-gray-500">Receive system alerts via email</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Divider className="my-4" />
              <Button block danger>Reset All Settings</Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Settings;
