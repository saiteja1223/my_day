import { useState, useEffect } from 'react';
import type { Employee } from '../../../types/index';

// Mock data for demonstration
const mockEmployees: Employee[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1-555-0123',
    department: 'Engineering',
    position: 'Senior Software Engineer',
    salary: 95000,
    hireDate: '2023-01-15T00:00:00Z',
    manager: 'Jane Smith',
    status: 'active',
    address: {
      street: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Jane Doe',
      phone: '+1-555-0124',
      relationship: 'Spouse',
    },
    createdAt: '2023-01-15T00:00:00Z',
    updatedAt: '2023-01-15T00:00:00Z',
  },
  {
    id: '2',
    employeeId: 'EMP002',
    firstName: 'Sarah',
    lastName: 'Wilson',
    email: 'sarah.wilson@company.com',
    phone: '+1-555-0125',
    department: 'Marketing',
    position: 'Marketing Manager',
    salary: 75000,
    hireDate: '2023-03-20T00:00:00Z',
    status: 'active',
    address: {
      street: '456 Oak Ave',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Mike Wilson',
      phone: '+1-555-0126',
      relationship: 'Spouse',
    },
    createdAt: '2023-03-20T00:00:00Z',
    updatedAt: '2023-03-20T00:00:00Z',
  },
  {
    id: '3',
    employeeId: 'EMP003',
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@company.com',
    phone: '+1-555-0127',
    department: 'Human Resources',
    position: 'HR Specialist',
    salary: 65000,
    hireDate: '2023-02-10T00:00:00Z',
    status: 'active',
    address: {
      street: '789 Pine St',
      city: 'Oakland',
      state: 'CA',
      zipCode: '94607',
      country: 'USA',
    },
    emergencyContact: {
      name: 'Lisa Brown',
      phone: '+1-555-0128',
      relationship: 'Spouse',
    },
    createdAt: '2023-02-10T00:00:00Z',
    updatedAt: '2023-02-10T00:00:00Z',
  },
];

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const loadEmployees = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEmployees(mockEmployees);
      setIsLoading(false);
    };

    loadEmployees();
  }, []);

  const addEmployee = async (employeeData: Partial<Employee>) => {
    const newEmployee: Employee = {
      id: Date.now().toString(),
      employeeId: `EMP${String(employees.length + 1).padStart(3, '0')}`,
      ...employeeData,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Employee;

    setEmployees(prev => [...prev, newEmployee]);
  };

  const updateEmployee = async (id: string, employeeData: Partial<Employee>) => {
    setEmployees(prev =>
      prev.map(emp =>
        emp.id === id
          ? { ...emp, ...employeeData, updatedAt: new Date().toISOString() }
          : emp
      )
    );
  };

  const deleteEmployee = async (id: string) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  return {
    employees,
    isLoading,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  };
};
