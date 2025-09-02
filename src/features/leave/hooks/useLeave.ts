import { useState, useEffect } from 'react';
import type { LeaveRequest } from '../../../types';
// import { useAuthStore } from '../../../store/authStore';

// Mock data for demonstration
const mockLeaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '1',
    employee: {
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
    type: 'vacation',
    startDate: '2024-12-20T00:00:00Z',
    endDate: '2024-12-24T00:00:00Z',
    days: 5,
    reason: 'Christmas vacation with family',
    status: 'pending',
    createdAt: '2024-12-10T00:00:00Z',
    updatedAt: '2024-12-10T00:00:00Z',
  },
  {
    id: '2',
    employeeId: '2',
    employee: {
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
    type: 'sick',
    startDate: '2024-12-08T00:00:00Z',
    endDate: '2024-12-09T00:00:00Z',
    days: 2,
    reason: 'Flu symptoms',
    status: 'approved',
    approvedBy: 'admin',
    approvedAt: '2024-12-08T10:00:00Z',
    createdAt: '2024-12-07T00:00:00Z',
    updatedAt: '2024-12-08T10:00:00Z',
  },
];

export const useLeave = () => {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // const { user } = useAuthStore();
  const  user: any = {
  id: 'user_001',
  firstName: 'Sai',
  lastName: 'Ray',
  email: 'alex.ray@platform.com',
  role: 'admin',
  position: 'Platform Administrator',
  department: 'System',
  isActive: true,
  organizationName: 'Tekh Arkhe.',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

  useEffect(() => {
    // Simulate API call
    const loadLeaveRequests = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Filter by role - employees only see their own requests
      const filteredRequests = user?.role === 'employee' 
        ? mockLeaveRequests.filter(req => req.employeeId === user.id)
        : mockLeaveRequests;
      
      setLeaveRequests(filteredRequests);
      setIsLoading(false);
    };

    loadLeaveRequests();
  }, [user]);

  const addLeaveRequest = async (leaveData: Partial<LeaveRequest>) => {
    if (!user) return;

    const newLeaveRequest: LeaveRequest = {
      id: Date.now().toString(),
      employeeId: user.id,
      employee: {
        id: user.id,
        employeeId: 'EMP004',
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: '+1-555-0129',
        department: user.department || 'Unknown',
        position: user.position || 'Unknown',
        salary: 70000,
        hireDate: '2023-01-01T00:00:00Z',
        status: 'active',
        address: {
          street: '321 Elm St',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94103',
          country: 'USA',
        },
        emergencyContact: {
          name: 'Emergency Contact',
          phone: '+1-555-0130',
          relationship: 'Friend',
        },
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      },
      ...leaveData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as LeaveRequest;

    setLeaveRequests(prev => [...prev, newLeaveRequest]);
  };

  const approveLeave = async (id: string) => {
    setLeaveRequests(prev =>
      prev.map(leave =>
        leave.id === id
          ? {
              ...leave,
              status: 'approved' as const,
              approvedBy: user?.id,
              approvedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : leave
      )
    );
  };

  const rejectLeave = async (id: string) => {
    setLeaveRequests(prev =>
      prev.map(leave =>
        leave.id === id
          ? {
              ...leave,
              status: 'rejected' as const,
              approvedBy: user?.id,
              approvedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : leave
      )
    );
  };

  return {
    leaveRequests,
    isLoading,
    addLeaveRequest,
    approveLeave,
    rejectLeave,
  };
};