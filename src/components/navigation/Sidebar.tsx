import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Users,
  Clock,
  DollarSign,
  Calendar,
  UserPlus,
  TrendingUp,
  Settings,
  Building2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
// import { useAppStore } from '../../store/appStore';
// import { useAuthStore } from '../../store/authStore';
import { clsx } from 'clsx';

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Building2, roles: ['admin', 'hr', 'employee'] },
  { name: 'Employees', href: '/employees', icon: Users, roles: ['admin', 'hr'] },
  { name: 'Attendance', href: '/attendance', icon: Clock, roles: ['admin', 'hr', 'employee'] },
  { name: 'Payroll', href: '/payroll', icon: DollarSign, roles: ['admin', 'hr'] },
  { name: 'Leave', href: '/leave', icon: Calendar, roles: ['admin', 'hr', 'employee'] },
  { name: 'Onboarding', href: '/onboarding', icon: UserPlus, roles: ['admin', 'hr'] },
  { name: 'Performance', href: '/performance', icon: TrendingUp, roles: ['admin', 'hr', 'employee'] },
  { name: 'Settings', href: '/settings', icon: Settings, roles: ['admin'] },
];

export const Sidebar: React.FC = () => {
//   const { sidebarOpen, setSidebarOpen } = useAppStore();
//   const { user } = useAuthStore();

  const [sidebarOpen, setSidebarOpen] = React.useState(true);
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

  const filteredNavigation = navigationItems.filter(item => 
    user?.role && item.roles.includes(user.role)
  );

  return (
    <div
      className={clsx(
        'fixed inset-y-0 left-0 z-50 bg-white border-r border-slate-200 transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo and Toggle */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          {sidebarOpen && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-slate-900">HRMS</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {sidebarOpen ? (
              <ChevronLeft className="w-4 h-4 text-slate-600" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-600" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {filteredNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                clsx(
                  'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  'hover:bg-slate-100',
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                    : 'text-slate-700'
                )
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3">{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User Info */}
        {sidebarOpen && user && (
          <div className="p-4 border-t border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-sm font-medium">
                  {user.firstName[0]}{user.lastName[0]}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-slate-500 truncate">{user.role}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};