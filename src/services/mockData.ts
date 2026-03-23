import { Student, Teacher, FeeRecord, Book, LibraryMember, BookIssue, TransportRoute, TransportVehicle, TransportDriver, TransportAllocation } from '../types';

export const mockStudents: Student[] = [
  { id: '1', admissionNo: 'ADM001', name: 'Alice Johnson', class: '10', section: 'A', rollNo: '1', parentName: 'Robert Johnson', phone: '1234567890', status: 'Active', email: 'alice@example.com' },
  { id: '2', admissionNo: 'ADM002', name: 'Bob Smith', class: '10', section: 'A', rollNo: '2', parentName: 'William Smith', phone: '0987654321', status: 'Active', email: 'bob@example.com' },
  { id: '3', admissionNo: 'ADM003', name: 'Charlie Brown', class: '9', section: 'B', rollNo: '15', parentName: 'James Brown', phone: '5551234567', status: 'Active', email: 'charlie@example.com' },
];

export const mockTeachers: Teacher[] = [
  { id: '1', staffId: 'STF001', name: 'John Doe', email: 'john@school.com', phone: '1112223333', subjects: ['Mathematics', 'Physics'], qualification: 'M.Sc Mathematics', status: 'Active' },
  { id: '2', staffId: 'STF002', name: 'Sarah Wilson', email: 'sarah@school.com', phone: '4445556666', subjects: ['English', 'History'], qualification: 'MA English', status: 'Active' },
];

export const mockFees: FeeRecord[] = [
  { id: '1', studentId: '1', studentName: 'Alice Johnson', amount: 500, dueDate: '2024-04-15', status: 'Paid', type: 'Tuition Fee' },
  { id: '2', studentId: '2', studentName: 'Bob Smith', amount: 500, dueDate: '2024-04-15', status: 'Unpaid', type: 'Tuition Fee' },
];

// Library Mock Data
export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Advanced Mathematics',
    isbn: '978-3-16-148410-0',
    authors: ['Dr. R.K. Sharma'],
    publisher: 'Academic Press',
    year: 2022,
    edition: '5th',
    category: 'Academic',
    subject: 'Mathematics',
    language: 'English',
    totalCopies: 10,
    availableCopies: 7,
    location: 'Rack A-12',
    condition: 'New',
    status: 'Available',
    tags: ['Math', 'Calculus', 'Algebra']
  },
  {
    id: '2',
    title: 'The Great Gatsby',
    isbn: '978-0-7432-7356-5',
    authors: ['F. Scott Fitzgerald'],
    publisher: 'Scribner',
    year: 1925,
    edition: 'Classic',
    category: 'Fiction',
    language: 'English',
    totalCopies: 5,
    availableCopies: 2,
    location: 'Rack F-03',
    condition: 'Good',
    status: 'Available',
    tags: ['Classic', 'Literature']
  }
];

export const mockLibraryMembers: LibraryMember[] = [
  {
    id: '1',
    userId: '1',
    name: 'Alice Johnson',
    type: 'Student',
    registrationDate: '2023-09-01',
    expiryDate: '2024-09-01',
    status: 'Active',
    maxBooksAllowed: 3,
    finePerDay: 5,
    borrowedCount: 1
  },
  {
    id: '2',
    userId: 'STF001',
    name: 'John Doe',
    type: 'Teacher',
    registrationDate: '2023-08-15',
    expiryDate: '2025-08-15',
    status: 'Active',
    maxBooksAllowed: 10,
    finePerDay: 2,
    borrowedCount: 2
  }
];

export const mockBookIssues: BookIssue[] = [
  {
    id: '1',
    bookId: '1',
    bookTitle: 'Advanced Mathematics',
    memberId: '1',
    memberName: 'Alice Johnson',
    issueDate: '2024-03-10',
    dueDate: '2024-03-24',
    status: 'Issued',
    fineAmount: 0,
    renewalCount: 0
  },
  {
    id: '2',
    bookId: '2',
    bookTitle: 'The Great Gatsby',
    memberId: '2',
    memberName: 'John Doe',
    issueDate: '2024-02-15',
    dueDate: '2024-03-01',
    status: 'Overdue',
    fineAmount: 44,
    renewalCount: 1
  }
];

// Transport Mock Data
export const mockRoutes: TransportRoute[] = [
  {
    id: '1',
    routeName: 'North Zone Route',
    routeNumber: '101',
    startPoint: 'School Campus',
    endPoint: 'City Center',
    distance: 15,
    stops: [
      { id: 's1', name: 'Campus Gate', order: 1, distanceFromPrev: 0, arrivalTime: '07:00 AM', address: 'Main Road' },
      { id: 's2', name: 'Green Park', order: 2, distanceFromPrev: 5, arrivalTime: '07:15 AM', address: 'Park Avenue' },
      { id: 's3', name: 'City Center', order: 3, distanceFromPrev: 10, arrivalTime: '07:45 AM', address: 'Main Square' }
    ],
    vehicleId: 'v1',
    driverId: 'd1',
    status: 'Active'
  }
];

export const mockVehicles: TransportVehicle[] = [
  {
    id: 'v1',
    vehicleNumber: 'AB-123-CD',
    type: 'Bus',
    capacity: 50,
    model: 'Tata Starbus',
    year: 2021,
    insuranceExpiry: '2024-12-31',
    fitnessExpiry: '2025-06-30',
    pucExpiry: '2024-06-30',
    status: 'Active',
    fuelType: 'Diesel'
  }
];

export const mockDrivers: TransportDriver[] = [
  {
    id: 'd1',
    name: 'Michael Scott',
    phone: '9876543210',
    licenseNumber: 'DL-123456789',
    licenseExpiry: '2028-10-10',
    joiningDate: '2020-01-01',
    assignedVehicleId: 'v1',
    status: 'Active'
  }
];

export const mockAllocations: TransportAllocation[] = [
  {
    id: 'a1',
    studentId: '1',
    studentName: 'Alice Johnson',
    routeId: '1',
    stopId: 's2',
    pickupTime: '07:15 AM',
    dropTime: '03:30 PM',
    fee: 1200,
    status: 'Active'
  }
];

export const dashboardStats = {
  totalStudents: 1250,
  totalTeachers: 85,
  totalStaff: 45,
  revenue: 450000,
  attendanceRate: 94,
};

export const attendanceData = [
  { name: 'Mon', present: 92, absent: 8 },
  { name: 'Tue', present: 95, absent: 5 },
  { name: 'Wed', present: 88, absent: 12 },
  { name: 'Thu', present: 94, absent: 6 },
  { name: 'Fri', present: 90, absent: 10 },
];

// Additional Chart Mock Data
export const enrollmentTrendData = [
  { month: 'Jan', currentYear: 45, lastYear: 38 },
  { month: 'Feb', currentYear: 52, lastYear: 42 },
  { month: 'Mar', currentYear: 48, lastYear: 45 },
  { month: 'Apr', currentYear: 61, lastYear: 50 },
  { month: 'May', currentYear: 55, lastYear: 48 },
  { month: 'Jun', currentYear: 67, lastYear: 55 },
  { month: 'Jul', currentYear: 72, lastYear: 60 },
  { month: 'Aug', currentYear: 85, lastYear: 70 },
  { month: 'Sep', currentYear: 78, lastYear: 65 },
  { month: 'Oct', currentYear: 92, lastYear: 75 },
  { month: 'Nov', currentYear: 88, lastYear: 72 },
  { month: 'Dec', currentYear: 95, lastYear: 80 },
];

export const feeCollectionOverview = [
  { label: 'Collected', value: 75 },
  { label: 'Pending', value: 15 },
  { label: 'Overdue', value: 10 },
];

export const examPerformanceData = [
  { class: 'Class 1', average: 85 },
  { class: 'Class 2', average: 78 },
  { class: 'Class 3', average: 82 },
  { class: 'Class 4', average: 75 },
  { class: 'Class 5', average: 88 },
  { class: 'Class 6', average: 80 },
  { class: 'Class 7', average: 84 },
  { class: 'Class 8', average: 79 },
  { class: 'Class 9', average: 86 },
  { class: 'Class 10', average: 92 },
];

export const genderRatioData = [
  { label: 'Male', value: 650 },
  { label: 'Female', value: 600 },
];

export const monthlyRevenueTrend = [
  { month: 'Jan', revenue: 35000 },
  { month: 'Feb', revenue: 42000 },
  { month: 'Mar', revenue: 38000 },
  { month: 'Apr', revenue: 45000 },
  { month: 'May', revenue: 41000 },
  { month: 'Jun', revenue: 48000 },
];

export const classWisePopulation = [
  { class: 'Class 1', students: 120 },
  { class: 'Class 2', students: 115 },
  { class: 'Class 3', students: 130 },
  { class: 'Class 4', students: 125 },
  { class: 'Class 5', students: 110 },
  { class: 'Class 6', students: 105 },
  { class: 'Class 7', students: 118 },
  { class: 'Class 8', students: 112 },
  { class: 'Class 9', students: 108 },
  { class: 'Class 10', students: 102 },
];

export const studentGrowthData = [
  { year: '2019', count: 800 },
  { year: '2020', count: 950 },
  { year: '2021', count: 1050 },
  { year: '2022', count: 1150 },
  { year: '2023', count: 1250 },
];

export const subjectWiseTeacherAllocation = [
  { subject: 'Mathematics', teachers: 12 },
  { subject: 'Science', teachers: 15 },
  { subject: 'English', teachers: 10 },
  { subject: 'History', teachers: 8 },
  { subject: 'Geography', teachers: 7 },
  { subject: 'Physics', teachers: 9 },
  { subject: 'Chemistry', teachers: 9 },
  { subject: 'Biology', teachers: 10 },
];

export const staffAttendanceTrend = [
  { date: '2024-03-01', percentage: 95 },
  { date: '2024-03-05', percentage: 92 },
  { date: '2024-03-10', percentage: 98 },
  { date: '2024-03-15', percentage: 94 },
  { date: '2024-03-20', percentage: 96 },
];

export const libraryCirculationTrend = [
  { month: 'Jan', issues: 450, returns: 420 },
  { month: 'Feb', issues: 520, returns: 480 },
  { month: 'Mar', issues: 480, returns: 510 },
  { month: 'Apr', issues: 610, returns: 580 },
  { month: 'May', issues: 550, returns: 530 },
  { month: 'Jun', issues: 670, returns: 640 },
];

export const transportUtilization = [
  { label: 'In Use', value: 85 },
  { label: 'Maintenance', value: 10 },
  { label: 'Idle', value: 5 },
];

export const sectionWiseDistribution = [
  { class: 'Class 9', A: 45, B: 42, C: 38 },
  { class: 'Class 10', A: 40, B: 38, C: 35 },
  { class: 'Class 11', A: 35, B: 32, C: 30 },
  { class: 'Class 12', A: 30, B: 28, C: 25 },
];

export const experienceDistribution = [
  { range: '0-2 Yrs', count: 15 },
  { range: '2-5 Yrs', count: 25 },
  { range: '5-10 Yrs', count: 30 },
  { range: '10-15 Yrs', count: 10 },
  { range: '15+ Yrs', count: 5 },
];

export const dailyAttendanceTrend = Array.from({ length: 30 }, (_, i) => ({
  date: `2024-03-${(i + 1).toString().padStart(2, '0')}`,
  percentage: Math.floor(Math.random() * (98 - 85 + 1)) + 85
}));

export const classWiseAttendanceComparison = [
  { class: 'Class 1', present: 95, absent: 5 },
  { class: 'Class 2', present: 92, absent: 8 },
  { class: 'Class 3', present: 94, absent: 6 },
  { class: 'Class 4', present: 90, absent: 10 },
  { class: 'Class 5', present: 96, absent: 4 },
  { class: 'Class 6', present: 93, absent: 7 },
];

export const subjectWiseAverageMarks = [
  { subject: 'Math', average: 82 },
  { subject: 'Physics', average: 75 },
  { subject: 'Chemistry', average: 78 },
  { subject: 'Biology', average: 85 },
  { subject: 'English', average: 88 },
  { subject: 'History', average: 80 },
];

export const gradeDistribution = [
  { grade: 'A+', count: 15 },
  { grade: 'A', count: 35 },
  { grade: 'B', count: 25 },
  { grade: 'C', count: 15 },
  { grade: 'D', count: 8 },
  { grade: 'F', count: 2 },
];

export const passPercentageTrend = [
  { year: '2020', percentage: 92 },
  { year: '2021', percentage: 94 },
  { year: '2022', percentage: 93 },
  { year: '2023', percentage: 96 },
  { year: '2024', percentage: 98 },
];

export const monthlyCollectionVsTarget = [
  { month: 'Jan', collection: 45000, target: 50000 },
  { month: 'Feb', collection: 48000, target: 50000 },
  { month: 'Mar', collection: 52000, target: 50000 },
  { month: 'Apr', collection: 42000, target: 50000 },
  { month: 'May', collection: 38000, target: 50000 },
  { month: 'Jun', collection: 46000, target: 50000 },
];

export const feeTypeDistribution = [
  { type: 'Tuition Fee', amount: 150000 },
  { type: 'Transport Fee', amount: 45000 },
  { type: 'Library Fee', amount: 15000 },
  { type: 'Exam Fee', amount: 25000 },
  { type: 'Other Fees', amount: 15000 },
];

export const outstandingDuesByClass = [
  { class: 'Class 12', amount: 15000 },
  { class: 'Class 11', amount: 12000 },
  { class: 'Class 10', amount: 18000 },
  { class: 'Class 9', amount: 10000 },
  { class: 'Class 8', amount: 8000 },
  { class: 'Class 7', amount: 5000 },
];

export const mostBorrowedBooks = [
  { title: 'Advanced Mathematics', count: 45 },
  { title: 'The Great Gatsby', count: 32 },
  { title: 'Physics for Scientists', count: 28 },
  { title: 'To Kill a Mockingbird', count: 25 },
  { title: 'World History', count: 22 },
];

export const routeWiseStudentDistribution = [
  { route: 'Route 101', students: 45, capacity: 50 },
  { route: 'Route 102', students: 38, capacity: 40 },
  { route: 'Route 103', students: 25, capacity: 50 },
  { route: 'Route 104', students: 48, capacity: 50 },
  { route: 'Route 105', students: 15, capacity: 25 },
];

export const maintenanceCostTrend = [
  { month: 'Jan', cost: 12000 },
  { month: 'Feb', cost: 15000 },
  { month: 'Mar', cost: 8000 },
  { month: 'Apr', cost: 22000 },
  { month: 'May', cost: 11000 },
  { month: 'Jun', cost: 14000 },
];
