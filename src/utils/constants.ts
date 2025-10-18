/**
 * Application-wide constants
 * Centralized configuration for easier maintenance
 */

// Schema Categories
export const SCHEMA_CATEGORIES = {
  USER: "user",
  GROUP: "group",
  CUSTOM: "custom",
} as const;

export type SchemaCategory =
  (typeof SCHEMA_CATEGORIES)[keyof typeof SCHEMA_CATEGORIES];

// Color mappings for schema categories
export const CATEGORY_COLORS = {
  [SCHEMA_CATEGORIES.USER]: {
    bg: "bg-green-500",
    text: "text-green-700",
    badge: "bg-green-100",
    shadow: "shadow-green-500/50",
  },
  [SCHEMA_CATEGORIES.GROUP]: {
    bg: "bg-red-500",
    text: "text-red-700",
    badge: "bg-red-100",
    shadow: "shadow-red-500/50",
  },
  [SCHEMA_CATEGORIES.CUSTOM]: {
    bg: "bg-purple-500",
    text: "text-purple-700",
    badge: "bg-purple-100",
    shadow: "shadow-purple-500/50",
  },
} as const;

// Form validation limits
export const VALIDATION_LIMITS = {
  SEGMENT_NAME_MIN: 3,
  SEGMENT_NAME_MAX: 50,
  SCHEMA_LABEL_MIN: 2,
  MIN_SCHEMAS_REQUIRED: 1,
} as const;

// Toast/Alert messages
export const MESSAGES = {
  SUCCESS: {
    SEGMENT_SAVED: (name: string) => `Segment "${name}" saved successfully!`,
    SEGMENT_DELETED: "Segment deleted successfully",
    SCHEMA_CREATED: "Custom schema created successfully",
  },
  ERROR: {
    SAVE_FAILED: "Error saving segment. Please try again.",
    DELETE_FAILED: "Error deleting segment. Please try again.",
    NETWORK_ERROR: "Network error. Please check your connection.",
  },
  CONFIRM: {
    DELETE_SEGMENT: "Are you sure you want to delete this segment?",
  },
} as const;

// Default schema options
export const DEFAULT_SCHEMAS = [
  {
    id: "1",
    label: "First Name",
    value: "first_name",
    category: SCHEMA_CATEGORIES.USER,
  },
  {
    id: "2",
    label: "Last Name",
    value: "last_name",
    category: SCHEMA_CATEGORIES.USER,
  },
  {
    id: "3",
    label: "Gender",
    value: "gender",
    category: SCHEMA_CATEGORIES.USER,
  },
  { id: "4", label: "Age", value: "age", category: SCHEMA_CATEGORIES.USER },
  {
    id: "5",
    label: "Account Name",
    value: "account_name",
    category: SCHEMA_CATEGORIES.GROUP,
  },
  { id: "6", label: "City", value: "city", category: SCHEMA_CATEGORIES.USER },
  { id: "7", label: "State", value: "state", category: SCHEMA_CATEGORIES.USER },
] as const;

// Animation durations
export const ANIMATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
} as const;

// Webhook configuration (to be replaced with actual URL)
export const WEBHOOK_URL = "https://webhook.site/unique-id-here";

// Date format options
export const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
};
