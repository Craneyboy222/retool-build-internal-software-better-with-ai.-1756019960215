import { useState } from 'react';

const useValidation = <T extends {}>(initialValues: T, validate: (values: T) => Partial<T>) => {
  const [errors, setErrors] = useState<Partial<T>>({});

  const validateValues = (values: T) => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    return !Object.keys(validationErrors).length;
  };

  return { errors, validateValues };
};

export default useValidation;