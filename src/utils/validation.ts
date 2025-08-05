import { ValidationRule, ValidationSchema, ValidationErrors } from '@/types/validation';

export const phoneValidationRules: ValidationRule[] = [
  {
    required: true,
    message: 'شماره تلفن الزامی است'
  },
  {
    pattern: /^09[0-9]{9}$/,
    message: 'شماره تلفن باید با 09 شروع شود و 11 رقم باشد'
  }
];

export const authValidationSchema: ValidationSchema = {
  phone: phoneValidationRules
};

export const validateField = (value: string, rules: ValidationRule[]): string => {
  for (const rule of rules) {
    if (rule.required && !value.trim()) {
      return rule.message;
    }

    if (rule.pattern && value && !rule.pattern.test(value)) {
      return rule.message;
    }

    if (rule.minLength && value.length < rule.minLength) {
      return rule.message;
    }

    if (rule.maxLength && value.length > rule.maxLength) {
      return rule.message;
    }
  }

  return '';
};

export const validateForm = (data: Record<string, string>, schema: ValidationSchema): ValidationErrors => {
  const errors: ValidationErrors = {};

  Object.keys(schema).forEach(fieldName => {
    const fieldValue = data[fieldName] || '';
    const fieldRules = schema[fieldName];
    const error = validateField(fieldValue, fieldRules);
    
    if (error) {
      errors[fieldName] = error;
    }
  });

  return errors;
};
