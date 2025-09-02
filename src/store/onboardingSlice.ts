import { createSlice} from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import  {OnboardingFormData}  from '../types'; // Ensure this path is correct

interface OnboardingState {
  formData: OnboardingFormData;
  currentStep: number;
  totalSteps: number;
}

const initialFormData: OnboardingFormData = { /* ... paste your initial form data object here ... */ };

const initialState: OnboardingState = {
  formData: initialFormData,
  currentStep: 0,
  totalSteps: 7,
};

export const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    updateFormData: (state, action: PayloadAction<{ step: keyof OnboardingFormData; data: any }>) => {
      state.formData[action.payload.step] = action.payload.data;
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    resetForm: (state) => {
      state.formData = initialFormData;
      state.currentStep = 0;
    },
  },
});

export const { updateFormData, setCurrentStep, resetForm } = onboardingSlice.actions;
export default onboardingSlice.reducer;