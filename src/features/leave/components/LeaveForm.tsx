import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { useLeave } from '../hooks/useLeave';
// import { useAppStore } from '../../../store/appStore';

const schema = yup.object({
  type: yup.string().oneOf(['vacation', 'sick', 'personal', 'maternity', 'paternity']).required('Leave type is required'),
  startDate: yup.string().required('Start date is required'),
  endDate: yup.string().required('End date is required'),
  reason: yup.string().required('Reason is required'),
});

type LeaveFormData = yup.InferType<typeof schema>;

interface LeaveFormProps {
  onClose: () => void;
}

export const LeaveForm: React.FC<LeaveFormProps> = ({ onClose }) => {
  const { addLeaveRequest } = useLeave();
  // const { addNotification } = useAppStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeaveFormData>({
    resolver: yupResolver(schema),
  });

  const startDate = watch('startDate');
  const endDate = watch('endDate');

  const calculateDays = () => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays;
    }
    return 0;
  };

  const onSubmit = async (data: LeaveFormData) => {
    try {
      await addLeaveRequest({
        ...data,
        days: calculateDays(),
      });
      // addNotification({
      //   type: 'success',
      //   title: 'Success',
      //   message: 'Leave request submitted successfully',
      // });
      onClose();
    } catch (error) {
      // addNotification({
      //   type: 'error',
      //   title: 'Error',
      //   message: 'Failed to submit leave request',
      // });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Leave Type
        </label>
        <select
          className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          {...register('type')}
        >
          <option value="">Select leave type</option>
          <option value="vacation">Vacation</option>
          <option value="sick">Sick Leave</option>
          <option value="personal">Personal</option>
          <option value="maternity">Maternity</option>
          <option value="paternity">Paternity</option>
        </select>
        {errors.type && (
          <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Start Date"
          type="date"
          error={errors.startDate?.message}
          {...register('startDate')}
        />
        <Input
          label="End Date"
          type="date"
          error={errors.endDate?.message}
          {...register('endDate')}
        />
      </div>

      {startDate && endDate && (
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Total Days:</strong> {calculateDays()} days
          </p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Reason
        </label>
        <textarea
          rows={4}
          className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Please provide a reason for your leave request..."
          {...register('reason')}
        />
        {errors.reason && (
          <p className="mt-1 text-sm text-red-600">{errors.reason.message}</p>
        )}
      </div>

      <div className="flex justify-end space-x-3">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          Submit Request
        </Button>
      </div>
    </form>
  );
};