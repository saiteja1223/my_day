import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
//import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks'; // Or your path to hooks
import { useDispatch,useSelector } from 'react-redux';
//import { loginUser } from '../store/authSlice'; // Import the async thunk
import { addNotification } from '../store/appSlice'; // Import the notification 
// import  useAuthStore  from '../store/AuthSlice';
// import  useAppStore  from '../store/appSlice';
import { Mail, Lock } from 'lucide-react';

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

type LoginFormData = yup.InferType<typeof schema>;

export const LoginPage: React.FC = () => {
   const navigate = useNavigate();
  // const dispatch = useDispatch();
  // const selector = useSelector((state: any) => state.auth);
  //const { login, isLoading } = useDispatch ();
 // const { addNotification } = useSelector();
  const [showDemo, setShowDemo] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  });
  function onSubmit(data: LoginFormData) {
    navigate('/dashboard');
    //dispatch(loginUser(data));
  }

  // const onSubmit = async (data: LoginFormData) => {
  //   try {
  //     await login(data.email, data.password);
  //     addNotification({
  //       type: 'success',
  //       title: 'Welcome back!',
  //       message: 'You have successfully logged in.',
  //     });
  //     navigate('/dashboard');
  //   } catch (error) {
  //     addNotification({
  //       type: 'error',
  //       title: 'Login failed',
  //       message: 'Invalid email or password. Please try again.',
  //     });
  //   }
  // };

  const demoAccounts = [
    { role: 'Admin', email: 'admin@company.com', password: 'admin123' },
    { role: 'HR Manager', email: 'hr@company.com', password: 'hr123' },
    { role: 'Employee', email: 'employee@company.com', password: 'emp123' },
  ];

  const loginAsDemo = (email: string, password: string) => {
    setValue('email', email);
    setValue('password', password);
    setShowDemo(false);
  };

  return (
    <AuthLayout>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            leftIcon={<Mail size={16} />}
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            leftIcon={<Lock size={16} />}
            error={errors.password?.message}
            {...register('password')}
          />

          <Button
            type="submit"
            className="w-full"
           // isLoading={isLoading}
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setShowDemo(!showDemo)}
            className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
          >
            Try Demo Accounts
          </button>
        </div>

        {showDemo && (
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600 mb-3">Click to use demo credentials:</p>
            <div className="space-y-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  onClick={() => loginAsDemo(account.email, account.password)}
                  className="w-full text-left p-2 text-sm border border-slate-200 rounded hover:bg-white transition-colors"
                >
                  <div className="font-medium">{account.role}</div>
                  <div className="text-slate-500">{account.email}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  );
};