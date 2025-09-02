import React, { useState, useEffect } from 'react'; // Import useEffect for debugging

import { DynamicFormSection } from './DynamicFormSection';
import ProgresBar from './ProgresBar';
import { employeeData } from './formData'; // Assuming this is your config array

// --- Type Definitions ---
interface SectionData {
  [key: string]: string | number;
}
interface FormState {
  [key: string]: SectionData;
}
interface ErrorsState {
  [key: string]: string;
}

function DynamicOnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormState>({});
  const [errors, setErrors] = useState<ErrorsState>({});

  // --- DEBUGGING: Log formData whenever it changes ---
//   useEffect(() => {
//     // console.log("State Updated:", formData);
//   }, [formData]);
  // ----------------------------------------------------

  const handleNext = () => {
    if (currentStep < employeeData.length - 1) {
      setCurrentStep(currentStep + 1);
      console.log(formData,"data")
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleChange = (sectionKey: string, fieldName: string, value: string) => {
    // console.log(`Handling change: section=${sectionKey}, field=${fieldName}, value=${value}`); // Debug Log
    setFormData(prev => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] || {}),
        [fieldName]: value,
      },
    }));
  };

  // Get the config for the CURRENT step from the config array
  const currentSectionConfig = employeeData[currentStep];

  // Get the data for the CURRENT section from the STATE object
  const currentSectionData = formData[currentSectionConfig.key] || {};

  return (
    <div className="wizard-container">
      <ProgresBar steps={employeeData} currentStep={currentStep} />

      <DynamicFormSection
        sectionConfig={currentSectionConfig}
        sectionData={currentSectionData}
        onChange={handleChange}
        errors={errors}
      />

      <div className="mt-8 pt-4 border-t flex justify-between">
        {currentStep > 0 && (
          <button 
            className="font-bold py-2 px-4 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors" 
            onClick={handlePrevious}
          >
            Previous
          </button>
        )}
        
        {currentStep === 0 && <div />}

        <button 
          className="font-bold py-2 px-4 rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors" 
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default DynamicOnboardingWizard;