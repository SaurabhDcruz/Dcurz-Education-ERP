import React, { useState, useRef } from 'react';
import { Table, Tag, Button, Card, Tabs, Progress, Row, Col, Statistic, Modal, Descriptions, Divider, Alert, Tooltip } from 'antd';
import { GraduationCap, Award, FileText, TrendingUp, Calendar, Clock, MapPin, Printer, Download, Info, BarChart3 } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import ChartWrapper from '../components/ChartWrapper';
import { subjectWiseAverageMarks, gradeDistribution, passPercentageTrend } from '../services/mockData';

const Examinations: React.FC = () => {
  const [showReports, setShowReports] = useState(false);
  const [isExamModalOpen, setIsExamModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [selectedResult, setSelectedResult] = useState<any>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  
  const reportRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: reportRef,
    documentTitle: selectedResult ? `Report_Card_${selectedResult.student.replace(/\s+/g, '_')}` : 'Report_Card',
    onPrintError: (error) => console.error('Print Error:', error),
  });

  const handleDownloadPdf = async () => {
    if (!reportRef.current || !selectedResult) return;
    
    setIsGeneratingPdf(true);
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Report_Card_${selectedResult.student.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('PDF Generation Error:', error);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const exams = [
    { id: '1', name: 'Unit Test 1', date: '2024-05-10', status: 'Upcoming', class: 'All', time: '09:00 AM', duration: '2 Hours', venue: 'Main Hall' },
    { id: '2', name: 'Mid Term Exam', date: '2024-09-15', status: 'Pending', class: 'All', time: '10:00 AM', duration: '3 Hours', venue: 'Exam Hall A' },
    { id: '3', name: 'Final Exam', date: '2025-03-20', status: 'Pending', class: 'All', time: '09:00 AM', duration: '3 Hours', venue: 'Main Hall' },
  ];

  const results = [
    { id: '1', student: 'Alice Johnson', math: 92, physics: 88, english: 95, total: 275, grade: 'A+', attendance: '98%', rank: '1st' },
    { id: '2', student: 'Bob Smith', math: 78, physics: 82, english: 80, total: 240, grade: 'A', attendance: '92%', rank: '5th' },
  ];

  const handleViewExam = (exam: any) => {
    setSelectedExam(exam);
    setIsExamModalOpen(true);
  };

  const handleViewReport = (result: any) => {
    setSelectedResult(result);
    setIsReportModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Examinations & Grading</h2>
        <Button 
          icon={<BarChart3 size={18} />} 
          onClick={() => setShowReports(!showReports)}
        >
          {showReports ? 'Hide Analytics' : 'Show Analytics'}
        </Button>
      </div>

      {showReports && (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <Card title="Subject-wise Average Marks" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="bar"
                series={[{ name: 'Average Marks', data: subjectWiseAverageMarks.map(d => d.average) }]}
                options={{
                  xaxis: { categories: subjectWiseAverageMarks.map(d => d.subject) },
                  plotOptions: { bar: { borderRadius: 4, columnWidth: '50%' } }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Grade Distribution" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="donut"
                series={gradeDistribution.map(d => d.count)}
                options={{
                  labels: gradeDistribution.map(d => d.grade),
                  legend: { position: 'bottom' }
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Pass Percentage Trend" variant="borderless" className="shadow-sm">
              <ChartWrapper
                type="area"
                series={[{ name: 'Pass %', data: passPercentageTrend.map(d => d.percentage) }]}
                options={{
                  xaxis: { categories: passPercentageTrend.map(d => d.year) },
                  stroke: { curve: 'smooth', width: 3 },
                  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.3 } }
                }}
                height={300}
              />
            </Card>
          </Col>
        </Row>
      )}

      <Tabs 
        defaultActiveKey="1"
        items={[
          {
            key: '1',
            label: 'Exam Schedule',
            children: (
              <Card className="shadow-sm" variant="borderless">
                <Table 
                  dataSource={exams} 
                  rowKey="id"
                  scroll={{ x: 800 }}
                  columns={[
                    { title: 'Exam Name', dataIndex: 'name', key: 'name', width: 200 },
                    { title: 'Date', dataIndex: 'date', key: 'date', width: 120 },
                    { title: 'Class', dataIndex: 'class', key: 'class', width: 100 },
                    { 
                      title: 'Status', 
                      dataIndex: 'status', 
                      key: 'status',
                      width: 120,
                      render: (s: string) => <Tag color={s === 'Upcoming' ? 'blue' : 'orange'}>{s}</Tag>
                    },
                    { 
                      title: 'Action', 
                      key: 'action', 
                      width: 120,
                      fixed: 'right',
                      render: (_, record) => (
                        <Button type="link" onClick={() => handleViewExam(record)}>View Details</Button>
                      ) 
                    }
                  ]}
                />
              </Card>
            )
          },
          {
            key: '2',
            label: 'Results & Grading',
            children: (
              <div className="space-y-6">
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} lg={8}>
                    <Card className="shadow-sm" variant="borderless">
                      <Statistic title="Average Class Score" value={84.5} suffix="%" prefix={<TrendingUp size={20} className="mr-2" />} />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} lg={8}>
                    <Card className="shadow-sm" variant="borderless">
                      <Statistic title="Pass Percentage" value={98} suffix="%" prefix={<Award size={20} className="mr-2" />} />
                    </Card>
                  </Col>
                </Row>
                <Card title="Student Performance (Class 10A)" className="shadow-sm" variant="borderless">
                  <Table 
                    dataSource={results} 
                    rowKey="id"
                    scroll={{ x: 800 }}
                    columns={[
                      { title: 'Student', dataIndex: 'student', key: 'student', width: 150, fixed: 'left' },
                      { title: 'Math', dataIndex: 'math', key: 'math', width: 80 },
                      { title: 'Physics', dataIndex: 'physics', key: 'physics', width: 80 },
                      { title: 'English', dataIndex: 'english', key: 'english', width: 80 },
                      { title: 'Total', dataIndex: 'total', key: 'total', width: 80 },
                      { title: 'Grade', dataIndex: 'grade', key: 'grade', width: 80, render: (g: string) => <Tag color="green" className="font-bold">{g}</Tag> },
                      { 
                        title: 'Action', 
                        key: 'action', 
                        width: 150,
                        fixed: 'right',
                        render: (_, record) => (
                          <Button 
                            icon={<FileText size={16} />} 
                            type="link"
                            onClick={() => handleViewReport(record)}
                          >
                            Report Card
                          </Button>
                        ) 
                      }
                    ]}
                  />
                </Card>
              </div>
            )
          }
        ]}
      />

      {/* Exam Details Modal */}
      <Modal
        title="Examination Details"
        open={isExamModalOpen}
        onCancel={() => setIsExamModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsExamModalOpen(false)}>
            Close
          </Button>
        ]}
      >
        {selectedExam && (
          <div className="space-y-4 py-2">
            <h3 className="text-lg font-bold text-blue-600">{selectedExam.name}</h3>
            <Descriptions bordered column={1} size="small">
              <Descriptions.Item label={<div className="flex items-center gap-2"><Calendar size={14} /> Date</div>}>
                {selectedExam.date}
              </Descriptions.Item>
              <Descriptions.Item label={<div className="flex items-center gap-2"><Clock size={14} /> Time</div>}>
                {selectedExam.time}
              </Descriptions.Item>
              <Descriptions.Item label={<div className="flex items-center gap-2"><Clock size={14} /> Duration</div>}>
                {selectedExam.duration}
              </Descriptions.Item>
              <Descriptions.Item label={<div className="flex items-center gap-2"><MapPin size={14} /> Venue</div>}>
                {selectedExam.venue}
              </Descriptions.Item>
              <Descriptions.Item label="Target Classes">
                {selectedExam.class}
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={selectedExam.status === 'Upcoming' ? 'blue' : 'orange'}>{selectedExam.status}</Tag>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>

      {/* Report Card Modal */}
      <Modal
        title="Student Report Card"
        open={isReportModalOpen}
        onCancel={() => setIsReportModalOpen(false)}
        footer={[
          <Button 
            key="download" 
            icon={<Download size={16} />} 
            onClick={handleDownloadPdf}
            loading={isGeneratingPdf}
          >
            Download PDF
          </Button>,
          <Tooltip title="Printing is restricted in the preview sandbox. Please open in a new tab to use this feature.">
            <Button 
              key="print" 
              type="primary" 
              icon={<Printer size={16} />} 
              onClick={() => {
                if (handlePrint) {
                  handlePrint();
                } else {
                  window.print();
                }
              }}
            >
              Print Report
            </Button>
          </Tooltip>,
          <Button key="close" onClick={() => setIsReportModalOpen(false)}>
            Close
          </Button>
        ]}
        width={700}
      >
        {selectedResult && (
          <div className="space-y-4">
            <Alert
              message="Browser Restriction"
              description="Printing is often blocked in sandboxed previews. If the 'Print' button doesn't respond, please use 'Download PDF' or open the app in a new tab."
              type="info"
              showIcon
              icon={<Info size={16} />}
              closable
            />
            <div ref={reportRef} className="p-8 bg-white print:p-0 border border-gray-100 shadow-sm">
            <div className="space-y-6">
              <div className="text-center border-b-2 border-gray-800 pb-4">
                <h1 className="text-2xl font-bold uppercase tracking-widest">Global Excellence International School</h1>
                <p className="text-sm text-gray-600">123 Education Lane, Knowledge City, State - 567890</p>
                <div className="mt-4 inline-block bg-gray-800 text-white px-6 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Academic Progress Report
                </div>
                <p className="mt-2 text-gray-500 font-medium">Academic Year 2024-25</p>
              </div>

              <div className="grid grid-cols-2 gap-y-3 text-sm">
                <div className="flex gap-2"><span className="font-bold w-32">Student Name:</span> <span>{selectedResult.student}</span></div>
                <div className="flex gap-2"><span className="font-bold w-32">Class & Section:</span> <span>10A</span></div>
                <div className="flex gap-2"><span className="font-bold w-32">Admission No:</span> <span>ADM202400{selectedResult.id}</span></div>
                <div className="flex gap-2"><span className="font-bold w-32">Roll Number:</span> <span>{selectedResult.id}</span></div>
                <div className="flex gap-2"><span className="font-bold w-32">Attendance:</span> <span>{selectedResult.attendance}</span></div>
                <div className="flex gap-2"><span className="font-bold w-32">Class Rank:</span> <span>{selectedResult.rank}</span></div>
              </div>

              <Divider titlePlacement="left">Scholastic Areas</Divider>

              <Table
                pagination={false}
                size="small"
                rowKey="subject"
                bordered
                scroll={{ x: 500 }}
                dataSource={[
                  { subject: 'Mathematics', marks: selectedResult.math, max: 100, grade: selectedResult.math >= 90 ? 'A+' : 'A' },
                  { subject: 'Physics', marks: selectedResult.physics, max: 100, grade: selectedResult.physics >= 90 ? 'A+' : 'A' },
                  { subject: 'English', marks: selectedResult.english, max: 100, grade: selectedResult.english >= 90 ? 'A+' : 'A' },
                ]}
                columns={[
                  { title: 'Subject', dataIndex: 'subject', key: 'subject', className: 'font-bold' },
                  { title: 'Max Marks', dataIndex: 'max', key: 'max', align: 'center' },
                  { title: 'Marks Obtained', dataIndex: 'marks', key: 'marks', align: 'center' },
                  { title: 'Grade', dataIndex: 'grade', key: 'grade', align: 'center' },
                ]}
              />

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                  <p className="text-xs text-gray-500 uppercase font-bold">Total Marks</p>
                  <p className="text-xl font-bold text-gray-800">{selectedResult.total} / 300</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                  <p className="text-xs text-gray-500 uppercase font-bold">Percentage</p>
                  <p className="text-xl font-bold text-gray-800">{((selectedResult.total / 300) * 100).toFixed(1)}%</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                  <p className="text-xs text-gray-500 uppercase font-bold">Final Grade</p>
                  <p className="text-xl font-bold text-green-600">{selectedResult.grade}</p>
                </div>
              </div>

              <div className="mt-12 flex justify-between px-4">
                <div className="text-center">
                  <div className="w-32 border-b border-gray-400 mb-2"></div>
                  <p className="text-xs font-bold uppercase">Class Teacher</p>
                </div>
                <div className="text-center">
                  <div className="w-32 border-b border-gray-400 mb-2"></div>
                  <p className="text-xs font-bold uppercase">Principal</p>
                </div>
                <div className="text-center">
                  <div className="w-32 border-b border-gray-400 mb-2"></div>
                  <p className="text-xs font-bold uppercase">Parent's Signature</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
    </div>
  );
};

export default Examinations;
