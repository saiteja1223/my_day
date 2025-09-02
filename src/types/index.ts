// Global type definitions for the HRMS system

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'hr' | 'employee';
  avatar?: string;
  department?: string;
  position?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: number;
  hireDate: string;
  manager?: string;
  status: 'active' | 'inactive' | 'terminated';
  avatar?: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employee?: Employee;
  type: 'vacation' | 'sick' | 'personal' | 'maternity' | 'paternity';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: string;
  comments?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employee?: Employee;
  date: string;
  clockIn?: string;
  clockOut?: string;
  totalHours?: number;
  status: 'present' | 'absent' | 'late' | 'half-day';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employee?: Employee;
  month: string;
  year: number;
  baseSalary: number;
  overtime: number;
  bonuses: number;
  deductions: number;
  grossPay: number;
  netPay: number;
  taxes: number;
  status: 'draft' | 'processed' | 'paid';
  payDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  managerId?: string;
  manager?: Employee;
  employeeCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface FormData {
  keys: string;
  label: string;
  fields: {
    name: string;
    label: string;
    type: string;
    validation: {
      required: boolean;
    };
  }[];
}
// Defines the shape of a single input field's configuration
interface FieldConfig {
  name: string;
  label: string;
  type: string;
  placeholder?: string; // `?` makes the property optional
  validation?: {
    required?: boolean;
  };
}

// Defines the shape of the entire section's configuration
interface SectionConfig {
  key: string;
  label: string;
  title?: string;
  description?: string;
  fields?: FieldConfig[]; // An array of field configurations
}

// Defines the shape of the data for a single section
interface SectionData {
  // An object with any number of string keys, where the value is also a string
  [key: string]: string; 
}

// Defines the shape of the validation errors
interface Errors {
  [key: string]: string;
}

// Combines all the individual prop types into one interface for the component
interface DynamicFormSectionProps {
  sectionConfig: SectionConfig;
  sectionData: SectionData;
  onChange: (sectionKey: string, fieldName: string, value: string) => void;
  errors: Errors;
}