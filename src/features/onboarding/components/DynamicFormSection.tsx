import React from 'react';
import './dynamicForm.css'
// Defines the shape of a single input field's configuration
interface FieldConfig {
  name: string;
  label: string;
  type: string;
  placeholder?: string; // `?` makes the property optional
  validation?: {
    required?: boolean;
  };
}

// Defines the shape of the entire section's configuration
interface SectionConfig {
  key: string;
  label: string;
  title?: string;
  description?: string;
  fields?: FieldConfig[]; // An array of field configurations
}

// Defines the shape of the data for a single section
interface SectionData {
  // An object with any number of string keys, where the value is also a string
  [key: string]: string| number; 
}

// Defines the shape of the validation errors
interface Errors {
  [key: string]: string;
}

// Combines all the individual prop types into one interface for the component
interface DynamicFormSectionProps {
  sectionConfig: SectionConfig;
  sectionData: SectionData;
  onChange: (sectionKey: string, fieldName: string, value: string) => void;
  errors: Errors;
}
export const DynamicFormSection: React.FC<DynamicFormSectionProps> = ({ 
  sectionConfig, 
  sectionData, 
  onChange, 
  errors 
}) => {
  // If the config for some reason isn't passed, don't render anything.
  if (!sectionConfig) {
    return <div>Loading form section...</div>;
  }

    return (
    <div className="form-section">
      {/* This part stays the same */}
      <h2>{sectionConfig.title || sectionConfig.label}</h2>
      {sectionConfig.description && <p>{sectionConfig.description}</p>}
      
      {/* 
        ADD THIS WRAPPER DIV. 
        This is the element we will turn into a grid.
      */}
      <div className="form-fields-grid">
        {sectionConfig.fields && sectionConfig.fields.map(field => (
          // The .form-group is now a grid item
          <div className="form-group" key={field.name}>
            <label>
              {field.label} {field.validation?.required && '*'}
            </label>
            <input
              type={field.type}
              name={field.name}
              value={sectionData[field.name] || ''}
              placeholder={field.placeholder || ''}
              onChange={(e) => onChange(sectionConfig.key, field.name, e.target.value)}
              className={errors[field.name] ? 'has-error' : ''}
            />
            {errors[field.name] && <span className="error-text">{errors[field.name]}</span>}
          </div>
        ))}
      </div>
    </div>
  );

}

