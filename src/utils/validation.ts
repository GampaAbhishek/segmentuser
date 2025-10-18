/**
 * Validation utilities for form inputs
 * Provides reusable validation logic across the application
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates segment name
 */
export const validateSegmentName = (
  name: string,
  existingNames: string[] = []
): ValidationResult => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return { isValid: false, error: "Segment name is required" };
  }

  if (trimmedName.length < 3) {
    return {
      isValid: false,
      error: "Segment name must be at least 3 characters",
    };
  }

  if (trimmedName.length > 50) {
    return {
      isValid: false,
      error: "Segment name must be less than 50 characters",
    };
  }

  const nameExists = existingNames.some(
    (existingName) => existingName.toLowerCase() === trimmedName.toLowerCase()
  );

  if (nameExists) {
    return { isValid: false, error: "A segment with this name already exists" };
  }

  return { isValid: true };
};

/**
 * Validates schema selection
 */
export const validateSchemas = (schemas: string[]): ValidationResult => {
  const validSchemas = schemas.filter((schema) => schema);

  if (validSchemas.length === 0) {
    return { isValid: false, error: "At least one schema must be selected" };
  }

  return { isValid: true };
};

/**
 * Validates custom schema label
 */
export const validateSchemaLabel = (label: string): ValidationResult => {
  const trimmedLabel = label.trim();

  if (!trimmedLabel) {
    return { isValid: false, error: "Label is required" };
  }

  if (trimmedLabel.length < 2) {
    return { isValid: false, error: "Label must be at least 2 characters" };
  }

  return { isValid: true };
};

/**
 * Validates custom schema value (must be valid identifier)
 */
export const validateSchemaValue = (value: string): ValidationResult => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return { isValid: false, error: "Value is required" };
  }

  // Must start with letter and contain only lowercase letters, numbers, and underscores
  const isValidFormat = /^[a-z_][a-z0-9_]*$/.test(trimmedValue);

  if (!isValidFormat) {
    return {
      isValid: false,
      error:
        "Value must start with a letter and contain only lowercase letters, numbers, and underscores",
    };
  }

  return { isValid: true };
};

/**
 * Generates a valid schema value from a label
 */
export const generateSchemaValue = (label: string): string => {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, "_")
    .replace(/^[0-9]+/, "");
};

/**
 * Checks if a string is a valid email
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitizes user input to prevent XSS
 */
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
};
