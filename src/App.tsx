import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { App as AntdApp } from 'antd';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './components/MainLayout';
import Dashboard from './pages/Dashboard';
import StudentManagement from './pages/StudentManagement';
import TeacherManagement from './pages/TeacherManagement';
import Academics from './pages/Academics';
import AttendanceManagement from './pages/AttendanceManagement';
import Examinations from './pages/Examinations';
import FeeManagement from './pages/FeeManagement';
import Settings from './pages/Settings';
import LoginPage from './pages/LoginPage';

// Library Pages
import BookCatalog from './pages/library/BookCatalog';
import IssueReturn from './pages/library/IssueReturn';
import LibraryMembers from './pages/library/LibraryMembers';
import LibraryReports from './pages/library/LibraryReports';

// Transport Pages
import TransportRoutes from './pages/transport/TransportRoutes';
import TransportVehicles from './pages/transport/TransportVehicles';
import TransportDrivers from './pages/transport/TransportDrivers';
import TransportAllocation from './pages/transport/TransportAllocation';
import TransportTracking from './pages/transport/TransportTracking';
import TransportReports from './pages/transport/TransportReports';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <AntdApp>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/" element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="students" element={<StudentManagement />} />
              <Route path="teachers" element={<TeacherManagement />} />
              <Route path="academics" element={<Academics />} />
              <Route path="attendance" element={<AttendanceManagement />} />
              <Route path="exams" element={<Examinations />} />
              <Route path="fees" element={<FeeManagement />} />
              <Route path="settings" element={<Settings />} />
              
              {/* Library Module */}
              <Route path="library">
                <Route path="catalog" element={<BookCatalog />} />
                <Route path="issue-return" element={<IssueReturn />} />
                <Route path="members" element={<LibraryMembers />} />
                <Route path="reports" element={<LibraryReports />} />
                <Route index element={<Navigate to="catalog" replace />} />
              </Route>

              {/* Transport Module */}
              <Route path="transport">
                <Route path="routes" element={<TransportRoutes />} />
                <Route path="vehicles" element={<TransportVehicles />} />
                <Route path="drivers" element={<TransportDrivers />} />
                <Route path="allocation" element={<TransportAllocation />} />
                <Route path="tracking" element={<TransportTracking />} />
                <Route path="reports" element={<TransportReports />} />
                <Route index element={<Navigate to="routes" replace />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </AntdApp>
  );
};

export default App;
