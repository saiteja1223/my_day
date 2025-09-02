import React, { useState } from 'react';
import { Plus, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Table } from '../../../components/ui/Table';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { Modal } from '../../../components/ui/Modal';
import type { LeaveRequest } from '../../../types';
import { LeaveForm } from './LeaveForm';
import { useLeave } from '../hooks/useLeave';
// import { useAuthStore } from '../../../store/authStore';
import { format } from 'date-fns';

export const LeaveList: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);
  // const { user } = useAuthStore();
  const { leaveRequests, isLoading, approveLeave, rejectLeave } = useLeave();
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
  
};
  const handleAdd = () => {
    setSelectedLeave(null);
    setShowModal(true);
  };

  const handleApprove = async (leaveId: string) => {
    await approveLeave(leaveId);
  };

  const handleReject = async (leaveId: string) => {
    await rejectLeave(leaveId);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  const columns = [
    {
      key: 'employee.firstName' as keyof LeaveRequest,
      title: 'Employee',
      render: (value: any, record: LeaveRequest) => (
        <div>
          <p className="font-medium text-slate-900">
            {record.employee?.firstName} {record.employee?.lastName}
          </p>
          <p className="text-sm text-slate-500">{record.employee?.department}</p>
        </div>
      ),
    },
    {
      key: 'type' as keyof LeaveRequest,
      title: 'Type',
      render: (value: string) => (
        <Badge variant="info">
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'startDate' as keyof LeaveRequest,
      title: 'Start Date',
      render: (value: string) => format(new Date(value), 'MMM dd, yyyy'),
    },
    {
      key: 'endDate' as keyof LeaveRequest,
      title: 'End Date',
      render: (value: string) => format(new Date(value), 'MMM dd, yyyy'),
    },
    {
      key: 'days' as keyof LeaveRequest,
      title: 'Days',
      align: 'center' as const,
    },
    {
      key: 'status' as keyof LeaveRequest,
      title: 'Status',
      render: (value: string, record: LeaveRequest) => (
        <div className="flex items-center space-x-2">
          {getStatusIcon(value)}
          <Badge
            variant={
              value === 'approved' 
                ? 'success' 
                : value === 'rejected' 
                ? 'error' 
                : 'warning'
            }
          >
            {value}
          </Badge>
        </div>
      ),
    },
    {
      key: 'actions' as keyof LeaveRequest,
      title: 'Actions',
      width: '120px',
      render: (value: any, record: LeaveRequest) => (
        <div className="flex items-center space-x-2">
          {record.status === 'pending' && (user?.role === 'admin' || user?.role === 'hr') && (
            <>
              <button
                onClick={() => handleApprove(record.id)}
                className="p-1 text-slate-400 hover:text-green-600 transition-colors"
                title="Approve"
              >
                <CheckCircle size={16} />
              </button>
              <button
                onClick={() => handleReject(record.id)}
                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                title="Reject"
              >
                <XCircle size={16} />
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leave Management</h1>
          <p className="text-slate-600 mt-1">Manage leave requests and approvals</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Request Leave
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Pending Requests</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">
                {leaveRequests.filter(l => l.status === 'pending').length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Approved This Month</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {leaveRequests.filter(l => l.status === 'approved').length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Available Days</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">18</p>
            </div>
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
      </div>

      <Card>
        <Table
          data={leaveRequests}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No leave requests found"
        />
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Request Leave"
        size="lg"
      >
        <LeaveForm onClose={() => setShowModal(false)} />
      </Modal>
    </div>
  );
};