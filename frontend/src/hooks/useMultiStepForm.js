import { useState } from 'react';

/**
 * Reusable multi-step form state hook.
 * Preserves form data in memory across steps (never stores sensitive data in localStorage).
 */
export function useMultiStepForm({ initialData, totalSteps, validateStep }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleFieldChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const goToStep = (stepIndex) => {
    if (stepIndex >= 0 && stepIndex < totalSteps) {
      setErrors({});
      setCurrentStep(stepIndex);
    }
  };

  const nextStep = () => {
    if (typeof validateStep === 'function') {
      const stepErrors = validateStep(currentStep, formData);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return false;
      }
    }
    setErrors({});
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1));
    return true;
  };

  const prevStep = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return {
    currentStep,
    formData,
    errors,
    setErrors,
    handleFieldChange,
    goToStep,
    nextStep,
    prevStep,
  };
}
