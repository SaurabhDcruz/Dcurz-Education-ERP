import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Breadcrumb, theme, MenuProps } from 'antd';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserSquare2,
  BookOpen,
  CalendarCheck,
  GraduationCap,
  Wallet,
  Library,
  Bus,
  Bell,
  Settings,
  LogOut,
  Menu as MenuIcon,
  ChevronDown,
  Sun,
  Moon,
  Palette,
  Check,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme, ThemeType } from '../context/ThemeContext';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const { currentTheme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

  const isGlass = currentTheme === 'glass';

  const menuItems = [
    { key: '/', icon: <LayoutDashboard size={18} />, label: <Link to="/">Dashboard</Link> },
    { key: '/students', icon: <Users size={18} />, label: <Link to="/students">Students</Link> },
    { key: '/teachers', icon: <UserSquare2 size={18} />, label: <Link to="/teachers">Teachers</Link> },
    { key: '/academics', icon: <BookOpen size={18} />, label: <Link to="/academics">Academics</Link> },
    { key: '/attendance', icon: <CalendarCheck size={18} />, label: <Link to="/attendance">Attendance</Link> },
    { key: '/exams', icon: <GraduationCap size={18} />, label: <Link to="/exams">Examinations</Link> },
    { key: '/fees', icon: <Wallet size={18} />, label: <Link to="/fees">Fees</Link> },
    { 
      key: '/library', 
      icon: <Library size={18} />, 
      label: 'Library',
      children: [
        { key: '/library/catalog', label: <Link to="/library/catalog">Book Catalog</Link> },
        { key: '/library/issue-return', label: <Link to="/library/issue-return">Issue & Return</Link> },
        { key: '/library/members', label: <Link to="/library/members">Members</Link> },
        { key: '/library/reports', label: <Link to="/library/reports">Reports</Link> },
      ]
    },
    { 
      key: '/transport', 
      icon: <Bus size={18} />, 
      label: 'Transport',
      children: [
        { key: '/transport/routes', label: <Link to="/transport/routes">Routes</Link> },
        { key: '/transport/vehicles', label: <Link to="/transport/vehicles">Vehicles</Link> },
        { key: '/transport/drivers', label: <Link to="/transport/drivers">Drivers</Link> },
        { key: '/transport/allocation', label: <Link to="/transport/allocation">Allocation</Link> },
        { key: '/transport/tracking', label: <Link to="/transport/tracking">Live Tracking</Link> },
        { key: '/transport/reports', label: <Link to="/transport/reports">Reports</Link> },
      ]
    },
    { key: '/settings', icon: <Settings size={18} />, label: <Link to="/settings">Settings</Link> },
  ];

  const themeOptions = [
    { 
      key: 'modern-light', 
      label: 'Modern Light', 
      icon: <Sun size={16} className="text-blue-500" />,
      onClick: () => setTheme('modern-light'),
      extra: currentTheme === 'modern-light' && <Check size={14} className="text-green-500" />
    },
    { 
      key: 'professional-dark', 
      label: 'Professional Dark', 
      icon: <Moon size={16} className="text-gray-400" />,
      onClick: () => setTheme('professional-dark'),
      extra: currentTheme === 'professional-dark' && <Check size={14} className="text-green-500" />
    },
    { 
      key: 'vibrant-corporate', 
      label: 'Vibrant Corporate', 
      icon: <Palette size={16} className="text-purple-500" />,
      onClick: () => setTheme('vibrant-corporate'),
      extra: currentTheme === 'vibrant-corporate' && <Check size={14} className="text-green-500" />
    },
    { 
      key: 'glass', 
      label: 'Glass Morphism', 
      icon: <Sparkles size={16} className="text-cyan-500" />,
      onClick: () => setTheme('glass'),
      extra: currentTheme === 'glass' && <Check size={14} className="text-green-500" />
    },
  ];

  const userMenuItems: MenuProps['items'] = [
    { key: 'profile', label: 'My Profile' },
    { type: 'divider' },
    { 
      key: 'theme', 
      label: 'Theme', 
      children: themeOptions.map(opt => ({
        key: opt.key,
        label: (
          <div className="flex items-center justify-between w-full min-w-[160px]">
            <div className="flex items-center gap-2">
              {opt.icon}
              <span>{opt.label}</span>
            </div>
            {opt.extra}
          </div>
        ) as any,
        onClick: opt.onClick
      }))
    },
    { type: 'divider' },
    { key: 'logout', label: 'Logout', onClick: () => { logout(); navigate('/login'); } },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed} 
        width={240}
        style={{
          background: isGlass ? 'rgba(0, 21, 41, 0.8)' : undefined,
          backdropFilter: isGlass ? 'blur(10px)' : undefined,
          borderRight: isGlass ? '1px solid rgba(255, 255, 255, 0.1)' : undefined,
        }}
      >
        <div className={`flex items-center justify-center h-16 border-b border-gray-700 ${isGlass ? 'bg-transparent' : 'bg-[#001529]'}`}>
          <h1 className={`text-white font-bold transition-all duration-300 ${collapsed ? 'text-xl' : 'text-2xl'}`}>
            {collapsed ? 'ES' : 'EduSmart'}
          </h1>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          className="mt-4"
        />
      </Sider>
      <Layout>
        <Header 
          style={{ 
            padding: 0, 
            background: isGlass ? 'rgba(255, 255, 255, 0.4)' : colorBgContainer,
            backdropFilter: isGlass ? 'blur(10px)' : undefined,
            borderBottom: isGlass ? '1px solid rgba(255, 255, 255, 0.2)' : undefined,
          }} 
          className="flex items-center justify-between px-6 shadow-sm"
        >
          <Button
            type="text"
            icon={<MenuIcon size={20} />}
            onClick={() => setCollapsed(!collapsed)}
            className="w-16 h-16"
          />
          
          <div className="flex items-center gap-6">
            <Button type="text" icon={<Bell size={20} />} />
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                <Avatar src={user?.avatar} />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold leading-none">{user?.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{user?.role}</p>
                </div>
                <ChevronDown size={14} className="text-gray-400" />
              </div>
            </Dropdown>
          </div>
        </Header>
        
        <Content className="m-6">
          <Breadcrumb 
            className="mb-6"
            items={[
              { title: 'Home' },
              ...location.pathname.split('/').filter(i => i).map((path) => ({
                title: path.charAt(0).toUpperCase() + path.slice(1)
              }))
            ]}
          />
          
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: isGlass ? 'transparent' : colorBgContainer,
              borderRadius: borderRadiusLG,
              boxShadow: isGlass ? 'none' : undefined,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
