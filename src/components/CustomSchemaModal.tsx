"use client";

import { useState } from "react";
import { FiX, FiSave } from "react-icons/fi";

interface CustomSchemaInput {
  id: string;
  label: string;
  value: string;
  category: "user" | "group" | "custom";
}

interface CustomSchemaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (schema: CustomSchemaInput) => void;
}

export default function CustomSchemaModal({
  isOpen,
  onClose,
  onSave,
}: CustomSchemaModalProps) {
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [category, setCategory] = useState<"user" | "group" | "custom">(
    "custom"
  );
  const [errors, setErrors] = useState<{
    label?: string;
    value?: string;
  }>({});

  const validateForm = () => {
    const newErrors: { label?: string; value?: string } = {};

    if (!label.trim()) {
      newErrors.label = "Label is required";
    } else if (label.trim().length < 2) {
      newErrors.label = "Label must be at least 2 characters";
    }

    if (!value.trim()) {
      newErrors.value = "Value is required";
    } else if (!/^[a-z_][a-z0-9_]*$/.test(value.trim())) {
      newErrors.value =
        "Value must start with a letter and contain only lowercase letters, numbers, and underscores";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    const customSchema: CustomSchemaInput = {
      id: Date.now().toString(),
      label: label.trim(),
      value: value.trim(),
      category,
    };

    onSave(customSchema);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setLabel("");
    setValue("");
    setCategory("custom");
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const generateValue = (inputLabel: string) => {
    return inputLabel
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "_")
      .replace(/^[0-9]+/, "");
  };

  const handleLabelChange = (newLabel: string) => {
    setLabel(newLabel);
    if (!value || value === generateValue(label)) {
      setValue(generateValue(newLabel));
    }
    if (errors.label) {
      setErrors((prev) => ({ ...prev, label: undefined }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Create Custom Schema</h2>
            <button
              onClick={handleClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <FiX />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Create a custom schema field that can be reused in segments
          </p>

          {/* Schema Label */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Schema Label <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Company Size, Purchase History"
              value={label}
              onChange={(e) => handleLabelChange(e.target.value)}
              className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 transition-all duration-200 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 hover:border-gray-400 dark:hover:border-gray-500 ${
                errors.label
                  ? "border-red-500 focus:ring-red-500 bg-red-50 dark:bg-red-900/20"
                  : "border-gray-300 dark:border-gray-600 focus:ring-purple-500"
              }`}
            />
            {errors.label && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-1 flex items-center gap-1">
                <span>⚠</span> {errors.label}
              </p>
            )}
          </div>

          {/* Schema Value */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Schema Value <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., company_size, purchase_history"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (errors.value) {
                  setErrors((prev) => ({ ...prev, value: undefined }));
                }
              }}
              className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 transition-all duration-200 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-mono hover:border-gray-400 dark:hover:border-gray-500 ${
                errors.value
                  ? "border-red-500 focus:ring-red-500 bg-red-50 dark:bg-red-900/20"
                  : "border-gray-300 dark:border-gray-600 focus:ring-purple-500"
              }`}
            />
            {errors.value && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-1 flex items-center gap-1">
                <span>⚠</span> {errors.value}
              </p>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
              <span>ℹ️</span> Used as the field identifier. Must be lowercase
              with underscores.
            </p>
          </div>

          {/* Category */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as "user" | "group" | "custom")
              }
              className="w-full p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="custom">Custom</option>
              <option value="user">User Trait</option>
              <option value="group">Group Trait</option>
            </select>
          </div>

          {/* Preview */}
          <div className="mb-6 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Preview:
            </h4>
            <div className="flex items-center gap-2">
              <span
                className={`w-3 h-3 rounded-full ${
                  category === "user"
                    ? "bg-green-500"
                    : category === "group"
                    ? "bg-red-500"
                    : "bg-purple-500"
                }`}
              ></span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {label || "Your Schema Label"} → {value || "your_schema_value"}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={!label.trim() || !value.trim()}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-2 rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              <FiSave /> Create Schema
            </button>
            <button
              onClick={handleClose}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 px-6 py-2 font-medium transition-colors"
            >
              <FiX /> Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
