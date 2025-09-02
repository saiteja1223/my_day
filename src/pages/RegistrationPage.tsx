import React from 'react';
import { AuthLayout } from '../layouts/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Mail, Lock } from 'lucide-react';
function RegistrationPage(){
      function onSubmit(data: any) {
   
    //dispatch(loginUser(data));
  }
    return(
        <AuthLayout>
    
        <div className="bg-white rounded-lg shadow-lg p-8">
        <form onSubmit={onSubmit} className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            leftIcon={<Mail size={16} />}
            // error={errors.email?.message}
            // {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            leftIcon={<Lock size={16} />}
            // error={errors.password?.message}
            // {...register('password')}
          />
           <Input
            label="Conform Password"
            type="password"
            leftIcon={<Lock size={16} />}
            // error={errors.password?.message}
            // {...register('password')}
          />

          <Button
            type="submit"
            className="w-full"
           // isLoading={isLoading}
          >
            Register 
          </Button>
        </form>
        </div>
        </AuthLayout>
    )
}
export default RegistrationPage;