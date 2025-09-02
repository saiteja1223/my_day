import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '../pages/LoginPage';
import { Dashboard } from '../pages/dashboard/Dashboard';
import { ProtectedRoute } from './ProtectedRoute';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DashboardPage } from '../pages/DashBoardPage';
import { AttendanceTracker } from '../features/attendence/components/AttendanceTracker';
import { LeaveList } from '../features/leave/components/LeaveList';
import RegistrationPage from '../pages/RegistrationPage';
import DynamicOnboardingWizard from '../features/onboarding/components/DynamicOnboardingWizard';
// import { EmployeeList } from '../features/employees/components/EmployeeList';
// import { EmployeeList } from '../features/employees/components/EmployeeList';

function AppRoutes() {
  return (
    <Routes>
      <Route path='/register' element={<RegistrationPage/>}/>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout/>
          </ProtectedRoute>
        }>
          

         <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
       
        <Route path="attendance" element={<AttendanceTracker />} />
           <Route path="leave" element={<LeaveList />} />
         {/* <Route path='employees' element={<EmployeeList />}/> */}
        <Route path='onboarding' element={<DynamicOnboardingWizard/>}/>
      </Route>
    </Routes>
  )
}

export default AppRoutes