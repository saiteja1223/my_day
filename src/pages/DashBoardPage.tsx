import React from 'react';
import { Users, Clock, Calendar, DollarSign, TrendingUp, UserCheck } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
// import { useAuthStore } from '../store/authStore';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, trendUp }) => (
  <Card>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <p className="text-3xl font-bold text-slate-900 mt-1">{value}</p>
        {trend && (
          <div className="flex items-center mt-2">
            <TrendingUp className={`w-4 h-4 mr-1 ${trendUp ? 'text-green-500' : 'text-red-500'}`} />
            <span className={`text-sm ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
              {trend}
            </span>
          </div>
        )}
      </div>
      <div className="p-3 bg-blue-50 rounded-lg">
        {icon}
      </div>
    </div>
  </Card>
);

export const DashboardPage: React.FC = () => {
//   const { user } = useAuthStore();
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
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};


  const stats = [
    {
      title: 'Total Employees',
      value: 248,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      trend: '+5.2%',
      trendUp: true,
    },
    {
      title: 'Present Today',
      value: 225,
      icon: <UserCheck className="w-6 h-6 text-green-600" />,
      trend: '90.7%',
      trendUp: true,
    },
    {
      title: 'Pending Leaves',
      value: 12,
      icon: <Calendar className="w-6 h-6 text-yellow-600" />,
    },
    {
      title: 'Monthly Payroll',
      value: '$487,250',
      icon: <DollarSign className="w-6 h-6 text-purple-600" />,
      trend: '+2.1%',
      trendUp: true,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'leave_request',
      message: 'John Doe submitted a leave request',
      time: '2 hours ago',
      status: 'pending',
    },
    {
      id: 2,
      type: 'employee_joined',
      message: 'Sarah Wilson joined the Engineering team',
      time: '4 hours ago',
      status: 'completed',
    },
    {
      id: 3,
      type: 'payroll_processed',
      message: 'November payroll has been processed',
      time: '1 day ago',
      status: 'completed',
    },
    {
      id: 4,
      type: 'attendance_alert',
      message: 'Late arrival alert for 3 employees',
      time: '2 days ago',
      status: 'warning',
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Team Building Event',
      date: 'Dec 15, 2024',
      department: 'All Departments',
    },
    {
      id: 2,
      title: 'Performance Reviews',
      date: 'Dec 20, 2024',
      department: 'Engineering',
    },
    {
      id: 3,
      title: 'Holiday Party',
      date: 'Dec 22, 2024',
      department: 'All Departments',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-slate-600 mt-1">
          Here's what's happening in your organization today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Recent Activities</h3>
            <Clock className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900">{activity.message}</p>
                  <div className="flex items-center mt-1 space-x-2">
                    <p className="text-xs text-slate-500">{activity.time}</p>
                    <Badge
                      variant={
                        activity.status === 'completed' 
                          ? 'success' 
                          : activity.status === 'warning' 
                          ? 'warning' 
                          : 'info'
                      }
                      size="sm"
                    >
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Upcoming Events</h3>
            <Calendar className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors">
                <h4 className="font-medium text-slate-900">{event.title}</h4>
                <p className="text-sm text-slate-600 mt-1">{event.date}</p>
                <Badge variant="info" size="sm" className="mt-2">
                  {event.department}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};