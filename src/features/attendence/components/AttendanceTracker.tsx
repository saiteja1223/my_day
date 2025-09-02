import React, { useState } from 'react';
import { Clock, LogIn, LogOut, Calendar } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Table } from '../../../components/ui/Table';
import { useAttendance } from '../hooks/useAttendance ';
// import { useAuthStore } from '../../../store/authStore';
import { format } from 'date-fns';

export const AttendanceTracker: React.FC = () => {
//   const { user } = useAuthStore();
  const { attendanceRecords, todayRecord, isLoading, clockIn, clockOut } = useAttendance();
  const [currentTime, setCurrentTime] = useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleClockIn = async () => {
    await clockIn();
  };

  const handleClockOut = async () => {
    await clockOut();
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      present: 'success',
      absent: 'error',
      late: 'warning',
      'half-day': 'info',
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || 'default'}>
        {status}
      </Badge>
    );
  };

  const columns = [
    {
      key: 'date' as keyof any,
      title: 'Date',
      render: (value: string) => format(new Date(value), 'MMM dd, yyyy'),
    },
    {
      key: 'clockIn' as keyof any,
      title: 'Clock In',
      render: (value: string) => value ? format(new Date(value), 'HH:mm') : '-',
    },
    {
      key: 'clockOut' as keyof any,
      title: 'Clock Out',
      render: (value: string) => value ? format(new Date(value), 'HH:mm') : '-',
    },
    {
      key: 'totalHours' as keyof any,
      title: 'Total Hours',
      render: (value: number) => value ? `${value.toFixed(1)}h` : '-',
    },
    {
      key: 'status' as keyof any,
      title: 'Status',
      render: (value: string) => getStatusBadge(value),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Attendance Tracker</h1>
        <p className="text-slate-600 mt-1">Track your daily attendance and work hours</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Clock In/Out Card */}
        <Card>
          <div className="text-center">
            <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <p className="text-2xl font-bold text-slate-900">
              {format(currentTime, 'HH:mm:ss')}
            </p>
            <p className="text-sm text-slate-500 mb-6">
              {format(currentTime, 'EEEE, MMMM dd, yyyy')}
            </p>
            
            {!todayRecord?.clockIn ? (
              <Button onClick={handleClockIn} className="w-full">
                <LogIn className="w-4 h-4 mr-2" />
                Clock In
              </Button>
            ) : !todayRecord?.clockOut ? (
              <Button onClick={handleClockOut} variant="secondary" className="w-full">
                <LogOut className="w-4 h-4 mr-2" />
                Clock Out
              </Button>
            ) : (
              <Badge variant="success" className="w-full py-2">
                Day Complete
              </Badge>
            )}
          </div>
        </Card>

        {/* Today's Summary */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Today's Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">Clock In:</span>
                <span className="font-medium">
                  {todayRecord?.clockIn 
                    ? format(new Date(todayRecord.clockIn), 'HH:mm')
                    : '-'
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Clock Out:</span>
                <span className="font-medium">
                  {todayRecord?.clockOut 
                    ? format(new Date(todayRecord.clockOut), 'HH:mm')
                    : '-'
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total Hours:</span>
                <span className="font-medium">
                  {todayRecord?.totalHours 
                    ? `${todayRecord.totalHours.toFixed(1)}h`
                    : '-'
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Status:</span>
                {todayRecord && getStatusBadge(todayRecord.status)}
              </div>
            </div>
          </div>
        </Card>

        {/* Weekly Stats */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">This Week</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">Days Present:</span>
                <span className="font-medium">4/5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total Hours:</span>
                <span className="font-medium">32.5h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Average Hours:</span>
                <span className="font-medium">8.1h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">On Time Rate:</span>
                <span className="font-medium text-green-600">100%</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Attendance History */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-900">Attendance History</h3>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            View Calendar
          </Button>
        </div>

        {/* <Table
          data={attendanceRecords}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No attendance records found"
        /> */}
      </Card>
    </div>
  );
};