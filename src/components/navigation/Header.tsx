import React, { useState } from 'react';
import { Bell, Search, LogOut, Menu } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';
// import { useAppStore } from '../../store/appStore';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  
 // const { user, logout } =   useState();
 //  const [ setSidebarOpen, sidebarOpen ] =   useState();
   function logout(){};
   function setSidebarOpen(){};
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

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen()}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5 text-slate-600" />
          </button>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search employees, departments..."
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-80"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors relative">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-slate-500">{user?.position}</p>
            </div>
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-sm font-medium">
                {user?.firstName[0]}{user?.lastName[0]}
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="text-slate-600 hover:text-slate-900"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};