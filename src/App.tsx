import React from 'react';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppRoutes  from '../src/routes/AppRoutes';
import  NotificationToast  from '../src/components/notifications/NotificationToast';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
    
        <AppRoutes />
        <NotificationToast />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;