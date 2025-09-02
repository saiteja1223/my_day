import React from 'react';
import './ProgressBar.css'; // We'll create this file next

// /**
//  * A presentational component to display the steps of the onboarding wizard.
//  * @param {Object[]} steps - An array of step configuration objects. Each object should have a `label`.
//  * @param {number} currentStep - The index of the currently active step.
//  */
interface ProgressBarProps {
  steps: { label: string }[];
  currentStep: number;
}
const ProgresBar = ({ steps, currentStep }: ProgressBarProps) => {
  return (
    <div className="progress-bar-container">
      {steps.map((step, index) => (
        // Use React.Fragment to provide a unique key for each element in the loop
        <React.Fragment key={index}>
          <div className="step-item">
            <div
              // The circle is 'active' if it's the current step or a completed step
              className={`step-circle ${index <= currentStep ? 'active' : ''}`}
            >
              {/* Show a checkmark for completed steps, otherwise show the number */}
              {index < currentStep ? '✔' : index + 1}
            </div>
            <div 
              // The label is 'current' only on the active step for highlighting
              className={`step-label ${index === currentStep ? 'current' : ''}`}
            >
              {step.label}
            </div>
          </div>
          {/* Render a connector line between steps, but not after the last one */}
          {index < steps.length - 1 && (
            <div
              // The line is 'active' if the step before it is completed
              className={`connector-line ${index < currentStep ? 'active' : ''}`}
            ></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ProgresBar;