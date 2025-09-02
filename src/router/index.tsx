// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { Dashboard } from '../pages/dashboard/Dashboard';
// // import { ProtectedRoute } from '../components/auth/ProtectedRoute';
// // import { MainLayout } from '../components/layout/MainLayout';
// // import { Login } from '../pages/auth/Login';
// // import { Dashboard } from '../pages/dashboard/Dashboard';
// // import { OnboardingFlow } from '../pages/onboarding/OnboardingFlow';
// // import { SalaryStructure } from '../pages/manager/SalaryStructure';
// // import { TeamManagement } from '../pages/manager/TeamManagement';
// // import { Reports } from '../pages/manager/Reports';
// // import { Unauthorized } from '../pages/errors/Unauthorized';
// // import { Organizations } from '../pages/platform-admin/Organizations';
// // import { Users } from '../pages/platform-admin/Users';
// // import { Employees } from '../pages/org-admin/Employees';
// // import { Profile } from '../pages/employee/Profile';
// // import { Documents } from '../pages/employee/Documents';
// // import { Settings } from '../pages/common/Settings';
// // import { useAuthStore } from '../store/authStore';

// export const AppRouter: React.FC = () => {
// //   const { isAuthenticated } = useAuthStore();

//   return (
//     <BrowserRouter>
//       <Routes>
        {/* <Route 
          path="/login" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
          } 
        /> */}
        
        {/* <Route path="/unauthorized" element={<Unauthorized />} /> */}
        
        {/* <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        > */}
          {/* <Route index element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} /> */}
          
          {/* Manager Routes
          <Route
            path="onboarding"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <OnboardingFlow />
              </ProtectedRoute>
            }
          />
          <Route
            path="team"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <TeamManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="reports"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <Reports />
              </ProtectedRoute>
            }
          />
          
          {/* Employee Routes */}
          {/* <Route
            path="salary"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <SalaryStructure />
              </ProtectedRoute>
            }
          />
          
          {/* Employee Routes */}
          {/* <Route
            path="profile"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <Profile />
              </ProtectedRoute>
            } */}
        
          {/* <Route
            path="documents"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <Documents />
              </ProtectedRoute>
            } */}
        
          
          {/* Org Admin Routes */}
          {/* <Route
            path="employees"
            element={
              <ProtectedRoute allowedRoles={['org_admin']}>
                <Employees />
              </ProtectedRoute>
            } */}
         
          
          {/* Platform Admin Routes */}
          {/* <Route
            path="users"
            element={
              <ProtectedRoute allowedRoles={['platform_admin']}>
                <Users />
              </ProtectedRoute>
            } */}
    
          {/* <Route
            path="organizations"
            element={
              <ProtectedRoute allowedRoles={['platform_admin']}>
                <Organizations />
              </ProtectedRoute>
            } */}
  
          
          {/* Common Routes */}
          {/* <Route
            path="settings"
            element={
              <Settings />
            }
          />
        </Route>
        
        <Route path="*" element={<Navigate to="/dashboard" />} />  */}
//       </Routes>
//     </BrowserRouter>
//   );
// };