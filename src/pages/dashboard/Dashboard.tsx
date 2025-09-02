import React from 'react';

import { Card } from '../../components/ui/Card';
import { Users, Building, FileText, DollarSign, TrendingUp, Clock } from 'lucide-react';

const statsData = {
  platform_admin: [
    { name: 'Total Organizations', value: '45', icon: Building, color: 'bg-blue-500' },
    { name: 'Total Users', value: '1,234', icon: Users, color: 'bg-green-500' },
    { name: 'Active Subscriptions', value: '42', icon: TrendingUp, color: 'bg-purple-500' },
    { name: 'Monthly Revenue', value: '$45,678', icon: DollarSign, color: 'bg-yellow-500' },
  ],
  org_admin: [
    { name: 'Total Employees', value: '156', icon: Users, color: 'bg-blue-500' },
    { name: 'Active Managers', value: '12', icon: Users, color: 'bg-green-500' },
    { name: 'Pending Onboarding', value: '8', icon: Clock, color: 'bg-orange-500' },
    { name: 'Documents Pending', value: '23', icon: FileText, color: 'bg-red-500' },
  ],
  manager: [
    { name: 'Team Members', value: '15', icon: Users, color: 'bg-blue-500' },
    { name: 'Pending Reviews', value: '5', icon: FileText, color: 'bg-orange-500' },
    { name: 'Onboarding Tasks', value: '3', icon: Clock, color: 'bg-green-500' },
    { name: 'Team Performance', value: '94%', icon: TrendingUp, color: 'bg-purple-500' },
  ],
  employee: [
    { name: 'Profile Completion', value: '85%', icon: Users, color: 'bg-blue-500' },
    { name: 'Documents Uploaded', value: '12/15', icon: FileText, color: 'bg-green-500' },
    { name: 'Pending Tasks', value: '3', icon: Clock, color: 'bg-orange-500' },
    { name: 'Training Progress', value: '67%', icon: TrendingUp, color: 'bg-purple-500' },
  ],
};

export const Dashboard: React.FC = () => {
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
  
  
//   if (!user) return null;

  const stats = statsData.org_admin ;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user.firstName}       
                          {/* //{user.name}! */}
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your {user.role.replace('_', ' ')} account today.
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">
            {user.organizationName && `${user.organizationName} • `}
            {user.role.replace('_', ' ').toUpperCase()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat: any) => (
          <Card key={stat.name} className="p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-full ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Sample activity item {item}
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {user.role === 'manager' && (
              <>
                <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors">
                  <p className="font-medium text-blue-900">Start Employee Onboarding</p>
                  <p className="text-sm text-blue-600">Begin the onboarding process for new hires</p>
                </button>
                <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-md transition-colors">
                  <p className="font-medium text-green-900">Review Team Performance</p>
                  <p className="text-sm text-green-600">Check team metrics and performance</p>
                </button>
              </>
            )}
            {user.role === 'employee' && (
              <>
                <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors">
                  <p className="font-medium text-blue-900">Complete Profile</p>
                  <p className="text-sm text-blue-600">Update your profile information</p>
                </button>
                <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-md transition-colors">
                  <p className="font-medium text-green-900">Upload Documents</p>
                  <p className="text-sm text-green-600">Upload required documents</p>
                </button>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};