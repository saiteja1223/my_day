import { useState, useEffect } from 'react';
import type { AttendanceRecord } from '../../../types';
// import { useAuthStore } from '../../../store/authStore';
// import { useAppStore } from '../../../store/appStore';
 const  user: any = {
  id: 'user_001',
  firstName: 'Sai',
  lastName: 'Ray',
  email: 'alex.ray@platform.com',
  role: 'platform_admin',
  position: 'Platform Administrator',
  department: 'System',
  isActive: true,
  organizationName: 'Tekh Arkhe.',
  
};

export const useAttendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [todayRecord, setTodayRecord] = useState<AttendanceRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
//   const { user } = useAuthStore();
//   const { addNotification } = useAppStore();

  const mockRecords: AttendanceRecord[] = [
    {
      id: '1',
      employeeId: user?.id || '1',
      date: '2024-12-09',
      clockIn: '2024-12-09T09:00:00Z',
      clockOut: '2024-12-09T17:30:00Z',
      totalHours: 8.5,
      status: 'present',
      createdAt: '2024-12-09T09:00:00Z',
      updatedAt: '2024-12-09T17:30:00Z',
    },
    {
      id: '2',
      employeeId: user?.id || '1',
      date: '2024-12-08',
      clockIn: '2024-12-08T09:15:00Z',
      clockOut: '2024-12-08T17:45:00Z',
      totalHours: 8.5,
      status: 'late',
      createdAt: '2024-12-08T09:15:00Z',
      updatedAt: '2024-12-08T17:45:00Z',
    },
    {
      id: '3',
      employeeId: user?.id || '1',
      date: '2024-12-07',
      clockIn: '2024-12-07T08:45:00Z',
      clockOut: '2024-12-07T17:15:00Z',
      totalHours: 8.5,
      status: 'present',
      createdAt: '2024-12-07T08:45:00Z',
      updatedAt: '2024-12-07T17:15:00Z',
    },
  ];

  useEffect(() => {
    const loadAttendance = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setAttendanceRecords(mockRecords);
      
      // Check if there's a record for today
      const today = new Date().toISOString().split('T')[0];
      const todaysRecord = mockRecords.find(record => 
        record.date === today && record.employeeId === user?.id
      );
      setTodayRecord(todaysRecord || null);
      
      setIsLoading(false);
    };

    if (user) {
      loadAttendance();
    }
  }, [user]);

  const clockIn = async () => {
    if (!user) return;

    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    const newRecord: AttendanceRecord = {
      id: Date.now().toString(),
      employeeId: user.id,
      date: today,
      clockIn: now.toISOString(),
      status: now.getHours() > 9 ? 'late' : 'present',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    setTodayRecord(newRecord);
    setAttendanceRecords(prev => [newRecord, ...prev]);
    
    // addNotification({
    //   type: 'success',
    //   title: 'Clocked In',
    //   message: `Welcome! You've clocked in at ${format(now, 'HH:mm')}`,
    // });
  };

  const clockOut = async () => {
    if (!todayRecord || !user) return;

    const now = new Date();
    const clockInTime = new Date(todayRecord.clockIn!);
    const totalHours = (now.getTime() - clockInTime.getTime()) / (1000 * 60 * 60);

    const updatedRecord: AttendanceRecord = {
      ...todayRecord,
      clockOut: now.toISOString(),
      totalHours: Math.round(totalHours * 10) / 10,
      updatedAt: now.toISOString(),
    };

    setTodayRecord(updatedRecord);
    setAttendanceRecords(prev =>
      prev.map(record =>
        record.id === todayRecord.id ? updatedRecord : record
      )
    );

    // addNotification({
    //   type: 'success',
    //   title: 'Clocked Out',
    //   message: `Good work today! Total hours: ${updatedRecord.totalHours?.toFixed(1)}h`,
    // });
  };

  return {
    attendanceRecords,
    todayRecord,
    isLoading,
    clockIn,
    clockOut,
  };
};

// Helper function for formatting (since we can't import date-fns format here due to mock)
const format = (date: Date, formatStr: string) => {
  if (formatStr === 'HH:mm') {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: false 
    });
  }
  return date.toLocaleString();
};