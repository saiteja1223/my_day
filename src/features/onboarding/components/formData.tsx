// This file is the single source of truth for your entire onboarding form.
// It defines the UI, data structure, and validation rules.

export const employeeData: any[] = [
  // --- Section 1: Basic Details ---
  {
    key: 'basicDetails',
    label: 'Basic Info',
    fields: [
      { name: 'personalEmail', label: 'Personal Email', type: 'email', validation: { required: true } },
      { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', validation: { required: true } },
      { name: 'alternateNumber', label: 'Alternate Number', type: 'tel' },
      { name: 'dob', label: 'Date of Birth', type: 'date', validation: { required: true } },
      { name: 'gender', label: 'Gender', type: 'select', options: ['MALE', 'FEMALE', 'OTHER'], validation: { required: true } },
      { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['YES', 'NO'], validation: { required: true } },
      { name: 'nationality', label: 'Nationality', type: 'text', defaultValue: 'Indian', validation: { required: true } },
      { name: 'bloodGroup', label: 'Blood Group', type: 'select', options: ['A_POSITIVE', 'A_NEGATIVE', 'B_POSITIVE', 'B_NEGATIVE', 'AB_POSITIVE', 'AB_NEGATIVE', 'O_POSITIVE', 'O_NEGATIVE'] },
    ],
  },
  // --- Section 2: Address Details ---
  {
    key: 'addressDetails',
    label: 'Address',
    fields: [
      { 
        name: 'currentAddress', 
        label: 'Current Address', 
        type: 'group', // Nested Object
        fields: [
          { name: 'street', label: 'Street', type: 'text', validation: { required: true } },
          { name: 'city', label: 'City', type: 'text', validation: { required: true } },
          { name: 'state', label: 'State', type: 'text', validation: { required: true } },
          { name: 'zipCode', label: 'Zip Code', type: 'text', validation: { required: true } },
          { name: 'country', label: 'Country', type: 'text', defaultValue: 'India', validation: { required: true } },
        ]
      },
      { 
        name: 'permanentAddress', 
        label: 'Permanent Address', 
        type: 'group', // Nested Object
        // You can add a checkbox here in a real app: "Same as Current Address"
        fields: [
          { name: 'street', label: 'Street', type: 'text', validation: { required: true } },
          { name: 'city', label: 'City', type: 'text', validation: { required: true } },
          { name: 'state', label: 'State', type: 'text', validation: { required: true } },
          { name: 'zipCode', label: 'Zip Code', type: 'text', validation: { required: true } },
          { name: 'country', label: 'Country', type: 'text', defaultValue: 'India', validation: { required: true } },
        ]
      },
    ],
  },
  // --- Section 3: Bank & PF Details ---
  {
    key: 'bankDetails',
    label: 'Bank & PF',
    fields: [
        { name: 'bankName', label: 'Bank Name', type: 'text', validation: { required: true } },
        { name: 'accountNumber', label: 'Account Number', type: 'text', validation: { required: true } },
        { name: 'ifscCode', label: 'IFSC Code', type: 'text', validation: { required: true } },
        { name: 'branchName', label: 'Branch Name', type: 'text', validation: { required: true } },
        { name: 'uan', label: 'UAN (Universal Account Number)', type: 'text', validation: { required: true } },
        { name: 'pfNumber', label: 'PF Number', type: 'text', validation: { required: true } },
        { name: 'esiNumber', label: 'ESI Number (if applicable)', type: 'text' },
    ]
  },
  // --- Section 4: Identification Details ---
  {
    key: 'identificationDetails',
    label: 'Identification',
    fields: [
        { name: 'aadhaarNumber', label: 'Aadhaar Number', type: 'number', validation: { required: true } },
        { name: 'panNumber', label: 'PAN Number', type: 'text', validation: { required: true } },
        { name: 'passportNumber', label: 'Passport Number', type: 'text' },
        { name: 'voterId', label: 'Voter ID', type: 'text' },
        { name: 'drivingLicense', label: 'Driving License', type: 'text' },
    ]
  },
  // --- Section 5: Family & Emergency Contact ---
  {
      key: 'familyInfo',
      label: 'Family Info',
      fields: [
          { name: 'parentName', label: "Parent's Name", type: 'text', validation: { required: true } },
          { name: 'spouseName', label: "Spouse's Name (if applicable)", type: 'text' },
          { name: 'emergencyContactName', label: 'Emergency Contact Name', type: 'text', validation: { required: true } },
          { name: 'emergencyContactRelation', label: 'Relation to Contact', type: 'text', validation: { required: true } },
          { name: 'emergencyContactNumber', label: 'Emergency Contact Number', type: 'tel', validation: { required: true } },
      ]
  },
  // --- Section 6: Profile Bio ---
  {
      key: 'profileInfo',
      label: 'Profile',
      fields: [
          { name: 'bio', label: 'Professional Bio', type: 'textarea', placeholder: 'A brief summary of your professional background and skills...' },
      ]
  },
  // --- Section 7: Education Details (Array) ---
  {
    key: 'educationDetails',
    label: 'Education',
    type: 'array', // Array of Objects
    itemLabel: 'Education Record',
    templateFields: [
      { name: 'highestQualification', label: 'Degree / Qualification', type: 'text', validation: { required: true } },
      { name: 'universityName', label: 'University / Institute Name', type: 'text', validation: { required: true } },
      { name: 'yearOfPassing', label: 'Year of Passing', type: 'number', validation: { required: true } },
      // Note: `otherDegrees` and `certifications` are arrays of strings. 
      // Handling this would require a more complex "tag input" component.
      // For simplicity, we'll treat them as comma-separated text.
      { name: 'otherDegrees', label: 'Other Degrees (comma-separated)', type: 'text' },
      { name: 'certifications', label: 'Certifications (comma-separated)', type: 'text' },
    ],
  },
  // --- Section 8: Work Experience (Array) ---
  {
    key: 'workExperiences',
    label: 'Work Experience',
    type: 'array', // Array of Objects
    itemLabel: 'Work Experience',
    templateFields: [
      { name: 'companyName', label: 'Company Name', type: 'text', validation: { required: true } },
      { name: 'designation', label: 'Designation', type: 'text', validation: { required: true } },
      { name: 'startDate', label: 'Start Date', type: 'date', validation: { required: true } },
      { name: 'endDate', label: 'End Date', type: 'date', validation: { required: true } },
      { name: 'reasonForLeaving', label: 'Reason For Leaving', type: 'textarea' },
    ],
  },
  // Note: Dynamic fields would require a separate API call to fetch their definitions first.
  // We'll skip `dynamicFieldValues` for now as it adds another layer of complexity.
  
  // --- Final Step: Review ---
  {
    key: 'review',
    label: 'Review & Submit',
  }
];