import React, { useState } from 'react';
import { Table, Button, Card, Row, Col, Tag, Modal, Form, Input, Select, App, Space } from 'antd';
import { BookOpen, DoorOpen, Plus, Edit, Trash2 } from 'lucide-react';

interface ClassData {
  id: string;
  name: string;
  section: string;
  teacher: string;
  students: number;
}

interface SubjectData {
  id: string;
  name: string;
  code: string;
  teacher: string;
}

const Academics: React.FC = () => {
  const { message, modal } = App.useApp();
  const [classes, setClasses] = useState<ClassData[]>([
    { id: '1', name: 'Class 9', section: 'A', teacher: 'John Doe', students: 45 },
    { id: '2', name: 'Class 9', section: 'B', teacher: 'Sarah Wilson', students: 42 },
    { id: '3', name: 'Class 10', section: 'A', teacher: 'Michael Ross', students: 38 },
  ]);

  const [subjects, setSubjects] = useState<SubjectData[]>([
    { id: '1', name: 'Mathematics', code: 'MATH101', teacher: 'John Doe' },
    { id: '2', name: 'Physics', code: 'PHY101', teacher: 'Sarah Wilson' },
    { id: '3', name: 'English', code: 'ENG101', teacher: 'Emily Blunt' },
  ]);

  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [classForm] = Form.useForm();
  const [subjectForm] = Form.useForm();

  const handleAddClass = (values: any) => {
    const newClass: ClassData = {
      id: Math.random().toString(36).substr(2, 9),
      ...values,
      students: 0,
    };
    setClasses([...classes, newClass]);
    setIsClassModalOpen(false);
    classForm.resetFields();
    message.success('Class added successfully');
  };

  const handleAddSubject = (values: any) => {
    const newSubject: SubjectData = {
      id: Math.random().toString(36).substr(2, 9),
      ...values,
    };
    setSubjects([...subjects, newSubject]);
    setIsSubjectModalOpen(false);
    subjectForm.resetFields();
    message.success('Subject added successfully');
  };

  const deleteClass = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to delete this class?',
      onOk: () => {
        setClasses(classes.filter(c => c.id !== id));
        message.success('Class deleted');
      }
    });
  };

  const deleteSubject = (id: string) => {
    modal.confirm({
      title: 'Are you sure you want to delete this subject?',
      onOk: () => {
        setSubjects(subjects.filter(s => s.id !== id));
        message.success('Subject deleted');
      }
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Academic Management</h2>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card 
            title={<div className="flex items-center gap-2"><DoorOpen size={18} /> Classes & Sections</div>}
            extra={<Button type="primary" size="small" icon={<Plus size={14} />} onClick={() => setIsClassModalOpen(true)}>Add Class</Button>}
            className="shadow-sm"
            variant="borderless"
          >
            <Table 
              dataSource={classes} 
              rowKey="id"
              pagination={false}
              size="small"
              scroll={{ x: 500 }}
              columns={[
                { title: 'Class', dataIndex: 'name', key: 'name', width: 100 },
                { title: 'Section', dataIndex: 'section', key: 'section', width: 80 },
                { title: 'Teacher', dataIndex: 'teacher', key: 'teacher', width: 150 },
                { 
                  title: 'Action', 
                  key: 'action',
                  width: 80,
                  fixed: 'right' as const,
                  render: (_, record) => (
                    <Space>
                      <Button type="text" size="small" icon={<Trash2 size={14} />} danger onClick={() => deleteClass(record.id)} />
                    </Space>
                  )
                },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card 
            title={<div className="flex items-center gap-2"><BookOpen size={18} /> Subjects</div>}
            extra={<Button type="primary" size="small" icon={<Plus size={14} />} onClick={() => setIsSubjectModalOpen(true)}>Add Subject</Button>}
            className="shadow-sm"
            variant="borderless"
          >
            <Table 
              dataSource={subjects} 
              rowKey="id"
              pagination={false}
              size="small"
              scroll={{ x: 500 }}
              columns={[
                { title: 'Subject', dataIndex: 'name', key: 'name', width: 150 },
                { title: 'Code', dataIndex: 'code', key: 'code', width: 100 },
                { title: 'Teacher', dataIndex: 'teacher', key: 'teacher', width: 150 },
                { 
                  title: 'Action', 
                  key: 'action',
                  width: 80,
                  fixed: 'right' as const,
                  render: (_, record) => (
                    <Space>
                      <Button type="text" size="small" icon={<Trash2 size={14} />} danger onClick={() => deleteSubject(record.id)} />
                    </Space>
                  )
                },
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Weekly Timetable (Class 10A)" className="shadow-sm" variant="borderless">
        <Table
          rowKey="key"
          dataSource={[
            { key: '1', time: '08:00 - 09:00', mon: 'Math', tue: 'Physics', wed: 'English', thu: 'Math', fri: 'History' },
            { key: '2', time: '09:00 - 10:00', mon: 'Physics', tue: 'Math', wed: 'History', thu: 'English', fri: 'Math' },
            { key: '3', time: '10:00 - 10:30', mon: 'Break', tue: 'Break', wed: 'Break', thu: 'Break', fri: 'Break' },
            { key: '4', time: '10:30 - 11:30', mon: 'English', tue: 'History', wed: 'Math', thu: 'Physics', fri: 'English' },
          ]}
          pagination={false}
          bordered
          size="small"
          scroll={{ x: 700 }}
          columns={[
            { title: 'Time', dataIndex: 'time', key: 'time', className: 'bg-gray-50 font-medium', width: 150, fixed: 'left' },
            { title: 'Mon', dataIndex: 'mon', key: 'mon', align: 'center', width: 120 },
            { title: 'Tue', dataIndex: 'tue', key: 'tue', align: 'center', width: 120 },
            { title: 'Wed', dataIndex: 'wed', key: 'wed', align: 'center', width: 120 },
            { title: 'Thu', dataIndex: 'thu', key: 'thu', align: 'center', width: 120 },
            { title: 'Fri', dataIndex: 'fri', key: 'fri', align: 'center', width: 120 },
          ]}
        />
      </Card>

      {/* Add Class Modal */}
      <Modal
        title="Add New Class"
        open={isClassModalOpen}
        onCancel={() => setIsClassModalOpen(false)}
        onOk={() => classForm.submit()}
      >
        <Form form={classForm} layout="vertical" onFinish={handleAddClass} className="mt-4">
          <Form.Item name="name" label="Class Name" rules={[{ required: true }]}>
            <Input placeholder="e.g. Class 11" />
          </Form.Item>
          <Form.Item name="section" label="Section" rules={[{ required: true }]}>
            <Input placeholder="e.g. A" />
          </Form.Item>
          <Form.Item name="teacher" label="Class Teacher" rules={[{ required: true }]}>
            <Input placeholder="Teacher Name" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Add Subject Modal */}
      <Modal
        title="Add New Subject"
        open={isSubjectModalOpen}
        onCancel={() => setIsSubjectModalOpen(false)}
        onOk={() => subjectForm.submit()}
      >
        <Form form={subjectForm} layout="vertical" onFinish={handleAddSubject} className="mt-4">
          <Form.Item name="name" label="Subject Name" rules={[{ required: true }]}>
            <Input placeholder="e.g. Chemistry" />
          </Form.Item>
          <Form.Item name="code" label="Subject Code" rules={[{ required: true }]}>
            <Input placeholder="e.g. CHEM101" />
          </Form.Item>
          <Form.Item name="teacher" label="Subject Teacher" rules={[{ required: true }]}>
            <Input placeholder="Teacher Name" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Academics;
