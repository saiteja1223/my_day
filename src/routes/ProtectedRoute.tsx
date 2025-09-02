import React from 'react';
import { Navigate } from 'react-router-dom';
// import { useAuthStore } from '../store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  roles?: ('admin' | 'hr' | 'employee')[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
//   roles = [],
}) => {
//   const { isAuthenticated, user } = useAuthStore();

  if (!true) {
    return <Navigate to="/login" replace />;
  }

//   if (roles.length > 0 && user && !roles.includes(user.role)) {
    // return <Navigate to="/dashboard" replace />;
//   }

  return <>{children}</>;
};