/**
 * Custom React hooks for reusable logic
 */

import { useState, useEffect, useCallback } from "react";
import { storageUtils, CustomSchema } from "./localStorage";

/**
 * Hook to manage segment data with automatic refresh
 */
export const useSegments = () => {
  const [segments, setSegments] = useState(storageUtils.getAllSegments());
  const [isLoading, setIsLoading] = useState(false);

  const refreshSegments = useCallback(() => {
    setIsLoading(true);
    try {
      const updatedSegments = storageUtils.getAllSegments();
      setSegments(updatedSegments);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteSegment = useCallback(
    (id: string) => {
      storageUtils.deleteSegment(id);
      refreshSegments();
    },
    [refreshSegments]
  );

  return {
    segments,
    isLoading,
    refreshSegments,
    deleteSegment,
    segmentCount: segments.length,
  };
};

/**
 * Hook to manage custom schemas
 */
export const useCustomSchemas = () => {
  const [customSchemas, setCustomSchemas] = useState(
    storageUtils.getAllCustomSchemas()
  );

  const refreshSchemas = useCallback(() => {
    const updated = storageUtils.getAllCustomSchemas();
    setCustomSchemas(updated);
  }, []);

  const addCustomSchema = useCallback(
    (schema: Omit<CustomSchema, "created_at">) => {
      storageUtils.saveCustomSchema(schema);
      refreshSchemas();
    },
    [refreshSchemas]
  );

  return {
    customSchemas,
    refreshSchemas,
    addCustomSchema,
  };
};

/**
 * Hook for debounced search
 */
export const useDebounce = <T>(value: T, delay: number = 300): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

/**
 * Hook for local storage with type safety
 */
export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      if (typeof window === "undefined") {
        return initialValue;
      }
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue] as const;
};

/**
 * Hook for managing form state with validation
 */
export const useFormValidation = <T extends Record<string, unknown>>(
  initialState: T,
  validationRules: Partial<
    Record<keyof T, (value: unknown) => string | undefined>
  >
) => {
  const [values, setValues] = useState<T>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const handleChange = useCallback(
    (name: keyof T, value: unknown) => {
      setValues((prev) => ({ ...prev, [name]: value }));

      // Clear error when user starts typing
      if (errors[name]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
    },
    [errors]
  );

  const handleBlur = useCallback(
    (name: keyof T) => {
      setTouched((prev) => ({ ...prev, [name]: true }));

      // Validate on blur
      const validator = validationRules[name];
      if (validator) {
        const error = validator(values[name]);
        if (error) {
          setErrors((prev) => ({ ...prev, [name]: error }));
        }
      }
    },
    [validationRules, values]
  );

  const validate = useCallback(() => {
    const newErrors: Partial<Record<keyof T, string>> = {};

    Object.keys(validationRules).forEach((key) => {
      const validator = validationRules[key as keyof T];
      if (validator) {
        const error = validator(values[key as keyof T]);
        if (error) {
          newErrors[key as keyof T] = error;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [validationRules, values]);

  const reset = useCallback(() => {
    setValues(initialState);
    setErrors({});
    setTouched({});
  }, [initialState]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validate,
    reset,
    setValues,
  };
};
