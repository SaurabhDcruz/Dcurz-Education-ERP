export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  class: string;
  section: string;
  rollNo: string;
  parentName: string;
  phone: string;
  status: 'Active' | 'Inactive';
  email: string;
}

export interface Teacher {
  id: string;
  staffId: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  qualification: string;
  status: 'Active' | 'Inactive';
}

export interface ClassInfo {
  id: string;
  name: string;
  section: string;
  classTeacher: string;
  roomNo: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Partial';
  type: string;
}

// Library Management Types
export interface Book {
  id: string;
  title: string;
  isbn: string;
  authors: string[];
  publisher: string;
  year: number;
  edition: string;
  category: 'Academic' | 'Fiction' | 'Non-Fiction' | 'Reference' | 'Magazine';
  subject?: string;
  language: string;
  totalCopies: number;
  availableCopies: number;
  location: string;
  coverImage?: string;
  description?: string;
  tags?: string[];
  condition: 'New' | 'Good' | 'Worn' | 'Damaged';
  status: 'Available' | 'Out of Stock' | 'Lost';
}

export interface LibraryMember {
  id: string;
  userId: string; // Link to Student or Teacher ID
  name: string;
  type: 'Student' | 'Teacher' | 'Staff';
  registrationDate: string;
  expiryDate: string;
  status: 'Active' | 'Expired' | 'Suspended';
  maxBooksAllowed: number;
  finePerDay: number;
  borrowedCount: number;
}

export interface BookIssue {
  id: string;
  bookId: string;
  bookTitle: string;
  memberId: string;
  memberName: string;
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'Issued' | 'Returned' | 'Overdue';
  fineAmount: number;
  renewalCount: number;
}

export interface BookReservation {
  id: string;
  bookId: string;
  memberId: string;
  reservationDate: string;
  expiryDate: string;
  status: 'Pending' | 'Fulfilled' | 'Expired' | 'Cancelled';
}

// Transport Management Types
export interface TransportRoute {
  id: string;
  routeName: string;
  routeNumber: string;
  startPoint: string;
  endPoint: string;
  distance: number;
  stops: TransportStop[];
  vehicleId: string;
  driverId: string;
  conductorName?: string;
  status: 'Active' | 'Inactive';
}

export interface TransportStop {
  id: string;
  name: string;
  order: number;
  distanceFromPrev: number;
  arrivalTime: string;
  address: string;
  landmark?: string;
}

export interface TransportVehicle {
  id: string;
  vehicleNumber: string;
  type: 'Bus' | 'Van' | 'Mini-Bus';
  capacity: number;
  model: string;
  year: number;
  insuranceExpiry: string;
  fitnessExpiry: string;
  pucExpiry: string;
  status: 'Active' | 'Maintenance' | 'Retired';
  fuelType: 'Diesel' | 'Petrol' | 'CNG' | 'Electric';
  gpsId?: string;
}

export interface TransportDriver {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  licenseExpiry: string;
  joiningDate: string;
  assignedVehicleId?: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  avatar?: string;
}

export interface TransportAllocation {
  id: string;
  studentId: string;
  studentName: string;
  routeId: string;
  stopId: string;
  pickupTime: string;
  dropTime: string;
  fee: number;
  status: 'Active' | 'Inactive';
}

export interface TransportAttendance {
  id: string;
  date: string;
  studentId: string;
  routeId: string;
  type: 'Pickup' | 'Dropoff';
  status: 'Present' | 'Absent';
  time: string;
}
