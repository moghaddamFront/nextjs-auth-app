import { useState, useCallback } from "react";
import {
  ValidationSchema,
  ValidationErrors,
  FormField,
} from "@/types/validation";
import { validateForm, validateField } from "@/utils/validation";

interface UseValidationReturn {
  fields: Record<string, FormField>;
  errors: ValidationErrors;
  isValid: boolean;
  validateSingleField: (name: string, value: string) => void;
  validateAllFields: () => boolean;
  updateField: (name: string, value: string) => void;
  resetValidation: () => void;
}

export const useValidation = (
  initialData: Record<string, string>,
  schema: ValidationSchema
): UseValidationReturn => {
  const [fields, setFields] = useState<Record<string, FormField>>(() => {
    const initialFields: Record<string, FormField> = {};
    Object.keys(initialData).forEach((key) => {
      initialFields[key] = {
        name: key,
        value: initialData[key],
        isValid: false, // شروع با false
        error: "",
      };
    });
    return initialFields;
  });

  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateSingleField = useCallback(
    (name: string, value: string) => {
      const rules = schema[name];
      if (!rules) return;

      const error = validateField(value, rules);
      const isValid = !error;

      setFields((prev) => ({
        ...prev,
        [name]: {
          ...prev[name],
          value,
          isValid,
          error,
        },
      }));

      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    },
    [schema]
  );

  const validateAllFields = useCallback((): boolean => {
    const currentData: Record<string, string> = {};
    Object.keys(fields).forEach((key) => {
      currentData[key] = fields[key].value;
    });

    const validationErrors = validateForm(currentData, schema);
    setErrors(validationErrors);

    const updatedFields = { ...fields };
    Object.keys(updatedFields).forEach((key) => {
      const error = validationErrors[key] || "";
      updatedFields[key] = {
        ...updatedFields[key],
        isValid: !error,
        error,
      };
    });
    setFields(updatedFields);

    return Object.keys(validationErrors).length === 0;
  }, [fields, schema]);

  const updateField = useCallback((name: string, value: string) => {
    setFields((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        value,
      },
    }));
  }, []);

  const resetValidation = useCallback(() => {
    const resetFields: Record<string, FormField> = {};
    Object.keys(fields).forEach((key) => {
      resetFields[key] = {
        name: key,
        value: "",
        isValid: false, // ریست هم با false
        error: "",
      };
    });
    setFields(resetFields);
    setErrors({});
  }, [fields]);

  // محاسبه isValid بهتر
  const isValid =
    Object.values(fields).every((field) => {
      return field.value.trim() !== "" && field.isValid;
    }) && Object.keys(errors).filter((key) => errors[key]).length === 0;

  return {
    fields,
    errors,
    isValid,
    validateSingleField,
    validateAllFields,
    updateField,
    resetValidation,
  };
};
