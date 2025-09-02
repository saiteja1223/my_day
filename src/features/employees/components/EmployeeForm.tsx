import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import type { Employee } from '../../../types';
import { useEmployees } from '../hooks/useEmployees';
// import { useAppStore } from '../../../store/appStore';

const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone is required'),
  department: yup.string().required('Department is required'),
  position: yup.string().required('Position is required'),
  salary: yup.number().positive('Salary must be positive').required('Salary is required'),
  hireDate: yup.string().required('Hire date is required'),
  street: yup.string().required('Street address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  zipCode: yup.string().required('ZIP code is required'),
  country: yup.string().required('Country is required'),
  emergencyContactName: yup.string().required('Emergency contact name is required'),
  emergencyContactPhone: yup.string().required('Emergency contact phone is required'),
  emergencyContactRelationship: yup.string().required('Emergency contact relationship is required'),
});

type EmployeeFormData = yup.InferType<typeof schema>;

interface EmployeeFormProps {
  employee?: Employee | null;
  mode: 'add' | 'edit' | 'view';
  onClose: () => void;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  employee,
  mode,
  onClose,
}) => {
  const { addEmployee, updateEmployee } = useEmployees();
  // const { addNotification } = useAppStore();
  const isReadonly = mode === 'view';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormData>({
    resolver: yupResolver(schema),
    defaultValues: employee ? {
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      position: employee.position,
      salary: employee.salary,
      hireDate: employee.hireDate.split('T')[0],
      street: employee.address.street,
      city: employee.address.city,
      state: employee.address.state,
      zipCode: employee.address.zipCode,
      country: employee.address.country,
      emergencyContactName: employee.emergencyContact.name,
      emergencyContactPhone: employee.emergencyContact.phone,
      emergencyContactRelationship: employee.emergencyContact.relationship,
    } : {},
  });

  const onSubmit = async (data: EmployeeFormData) => {
    try {
      const employeeData = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        department: data.department,
        position: data.position,
        salary: data.salary,
        hireDate: data.hireDate,
        address: {
          street: data.street,
          city: data.city,
          state: data.state,
          zipCode: data.zipCode,
          country: data.country,
        },
        emergencyContact: {
          name: data.emergencyContactName,
          phone: data.emergencyContactPhone,
          relationship: data.emergencyContactRelationship,
        },
      };

      if (mode === 'edit' && employee) {
        await updateEmployee(employee.id, employeeData);
        // addNotification({
        //   type: 'success',
        //   title: 'Success',
        //   message: 'Employee updated successfully',
        // });
      } else {
        await addEmployee(employeeData);
        // addNotification({
        //   type: 'success',
        //   title: 'Success',
        //   message: 'Employee added successfully',
        // });
      }
      onClose();
    } catch (error) {
      // addNotification({
      //   type: 'error',
      //   title: 'Error',
      //   message: 'Failed to save employee',
      // });
    }
  };

  if (isReadonly) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <p className="text-slate-900">{employee?.firstName} {employee?.lastName}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Employee ID</label>
            <p className="text-slate-900">{employee?.employeeId}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <p className="text-slate-900">{employee?.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <p className="text-slate-900">{employee?.phone}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
            <p className="text-slate-900">{employee?.department}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Position</label>
            <p className="text-slate-900">{employee?.position}</p>
          </div>
        </div>
        <div className="flex justify-end space-x-3">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="First Name"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <Input
          label="Last Name"
          error={errors.lastName?.message}
          {...register('lastName')}
        />
        <Input
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Phone"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Input
          label="Department"
          error={errors.department?.message}
          {...register('department')}
        />
        <Input
          label="Position"
          error={errors.position?.message}
          {...register('position')}
        />
        <Input
          label="Salary"
          type="number"
          error={errors.salary?.message}
          {...register('salary')}
        />
        <Input
          label="Hire Date"
          type="date"
          error={errors.hireDate?.message}
          {...register('hireDate')}
        />
      </div>

      <div>
        <h4 className="text-md font-medium text-slate-900 mb-4">Address Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Input
              label="Street Address"
              error={errors.street?.message}
              {...register('street')}
            />
          </div>
          <Input
            label="City"
            error={errors.city?.message}
            {...register('city')}
          />
          <Input
            label="State"
            error={errors.state?.message}
            {...register('state')}
          />
          <Input
            label="ZIP Code"
            error={errors.zipCode?.message}
            {...register('zipCode')}
          />
          <Input
            label="Country"
            error={errors.country?.message}
            {...register('country')}
          />
        </div>
      </div>

      <div>
        <h4 className="text-md font-medium text-slate-900 mb-4">Emergency Contact</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Name"
            error={errors.emergencyContactName?.message}
            {...register('emergencyContactName')}
          />
          <Input
            label="Phone"
            error={errors.emergencyContactPhone?.message}
            {...register('emergencyContactPhone')}
          />
          <Input
            label="Relationship"
            error={errors.emergencyContactRelationship?.message}
            {...register('emergencyContactRelationship')}
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {mode === 'edit' ? 'Update Employee' : 'Add Employee'}
        </Button>
      </div>
    </form>
  );
};