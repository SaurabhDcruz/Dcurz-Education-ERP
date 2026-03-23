import React, { useState } from 'react';
import { Form, Input, Button, Card, Select, App, Tabs } from 'antd';
import { User, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const LoginPage: React.FC = () => {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await login(values.email, values.role);
      message.success('Login successful!');
      navigate('/');
    } catch (error) {
      message.error('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-xl border-none rounded-2xl overflow-hidden" variant="borderless">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-lg shadow-blue-200">
              <ShieldCheck size={32} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">EduSmart ERP</h1>
            <p className="text-gray-500 mt-2">Welcome back! Please login to your account.</p>
          </div>

          <Form
            name="login"
            layout="vertical"
            onFinish={onFinish}
            initialValues={{ role: 'ADMIN' }}
          >
            <Form.Item
              name="role"
              label="Select Role"
              rules={[{ required: true, message: 'Please select your role!' }]}
            >
              <Select 
                size="large"
                options={[
                  { value: 'ADMIN', label: 'Administrator' },
                  { value: 'TEACHER', label: 'Teacher' },
                  { value: 'STUDENT', label: 'Student' },
                  { value: 'PARENT', label: 'Parent' },
                ]}
              />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: 'Please input your email!' },
                { type: 'email', message: 'Please enter a valid email!' }
              ]}
            >
              <Input 
                size="large" 
                prefix={<Mail size={18} className="text-gray-400 mr-2" />} 
                placeholder="admin@school.com" 
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password 
                size="large" 
                prefix={<Lock size={18} className="text-gray-400 mr-2" />} 
                placeholder="••••••••" 
              />
            </Form.Item>

            <div className="flex items-center justify-between mb-6">
              <Button type="link" className="p-0 h-auto text-sm">Forgot password?</Button>
            </div>

            <Form.Item className="mb-0">
              <Button 
                type="primary" 
                htmlType="submit" 
                size="large" 
                block 
                loading={loading}
                className="h-12 text-lg font-semibold rounded-xl"
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>
        </div>
        
        <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Don't have an account? <Button type="link" className="p-0 h-auto font-semibold">Contact School Admin</Button>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
