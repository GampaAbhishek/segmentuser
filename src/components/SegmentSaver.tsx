"use client";

import { useState, useEffect } from "react";
import { storageUtils, type CustomSchema } from "../utils/localStorage";
import {
  FiArrowLeft,
  FiPlus,
  FiMinus,
  FiSave,
  FiX,
  FiUser,
  FiUsers,
  FiSettings,
} from "react-icons/fi";
import CustomSchemaModal from "./CustomSchemaModal";

interface Schema {
  id: string;
  label: string;
  value: string;
  category?: "user" | "group" | "custom";
}

interface SegmentSaverProps {
  isOpen: boolean;
  onClose: () => void;
}

const schemaOptions: Schema[] = [
  { id: "1", label: "First Name", value: "first_name", category: "user" },
  { id: "2", label: "Last Name", value: "last_name", category: "user" },
  { id: "3", label: "Gender", value: "gender", category: "user" },
  { id: "4", label: "Age", value: "age", category: "user" },
  { id: "5", label: "Account Name", value: "account_name", category: "group" },
  { id: "6", label: "City", value: "city", category: "user" },
  { id: "7", label: "State", value: "state", category: "user" },
];

export default function SegmentSaver({ isOpen, onClose }: SegmentSaverProps) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState<string[]>(["", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    segmentName?: string;
    schemas?: string;
  }>({});
  const [allSchemas, setAllSchemas] = useState<Schema[]>(schemaOptions);
  const [isCustomSchemaModalOpen, setIsCustomSchemaModalOpen] = useState(false);

  useEffect(() => {
    loadCustomSchemas();
  }, []);

  const loadCustomSchemas = () => {
    const customSchemas = storageUtils.getAllCustomSchemas();
    const combinedSchemas = [
      ...schemaOptions,
      ...customSchemas.map((schema) => ({
        id: schema.id,
        label: schema.label,
        value: schema.value,
        category: schema.category,
      })),
    ];
    setAllSchemas(combinedSchemas);
  };

  const addNewSchema = () => {
    setSelectedSchemas([...selectedSchemas, ""]);
  };

  const removeSchema = (index: number) => {
    if (selectedSchemas.length > 1) {
      const newSchemas = selectedSchemas.filter((_, i) => i !== index);
      setSelectedSchemas(newSchemas);
    }
  };

  const updateSchema = (index: number, value: string) => {
    const newSchemas = [...selectedSchemas];
    newSchemas[index] = value;
    setSelectedSchemas(newSchemas);
  };

  const validateForm = () => {
    const newErrors: { segmentName?: string; schemas?: string } = {};

    // Validate segment name
    if (!segmentName.trim()) {
      newErrors.segmentName = "Segment name is required";
    } else if (segmentName.trim().length < 3) {
      newErrors.segmentName = "Segment name must be at least 3 characters";
    } else if (segmentName.trim().length > 50) {
      newErrors.segmentName = "Segment name must be less than 50 characters";
    }

    // Validate schemas
    const validSchemas = selectedSchemas.filter((schemaValue) => schemaValue);
    if (validSchemas.length === 0) {
      newErrors.schemas = "At least one schema must be selected";
    }

    // Check for existing segment name
    const existingSegments = storageUtils.getAllSegments();
    const nameExists = existingSegments.some(
      (segment) =>
        segment.segment_name.toLowerCase() === segmentName.trim().toLowerCase()
    );
    if (nameExists) {
      newErrors.segmentName = "A segment with this name already exists";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveSegment = async () => {
    if (!validateForm()) {
      return;
    }

    const selectedSchemaObjects = selectedSchemas
      .filter((schemaValue) => schemaValue)
      .map((schemaValue) => {
        const schema = allSchemas.find((s) => s.value === schemaValue);
        return {
          [schema?.value || ""]: schema?.label || "",
        };
      });

    const segmentData = {
      segment_name: segmentName.trim(),
      schema: selectedSchemaObjects,
    };

    setIsLoading(true);

    try {
      // Save to localStorage first
      const savedSegment = storageUtils.saveSegment(segmentData);

      // Also send to webhook if URL is configured
      try {
        const webhookUrl = "https://webhook.site/unique-id-here";
        if (webhookUrl.includes("unique-id-here")) {
          console.log(
            "Webhook URL not configured. Segment saved locally only."
          );
        } else {
          const response = await fetch(webhookUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(segmentData),
          });

          if (!response.ok) {
            console.warn("Webhook failed, but segment saved locally");
          }
        }
      } catch (webhookError) {
        console.warn("Webhook error, but segment saved locally:", webhookError);
      }

      alert(`Segment "${savedSegment.segment_name}" saved successfully!`);

      // Reset form
      setSegmentName("");
      setSelectedSchemas(["", ""]);
      setErrors({});
      onClose();
    } catch (error) {
      console.error("Error saving segment:", error);
      alert("Error saving segment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getAvailableOptions = (currentIndex: number) => {
    const usedValues = selectedSchemas.filter(
      (value, index) => value && index !== currentIndex
    );
    return allSchemas.filter((option) => !usedValues.includes(option.value));
  };

  const handleCustomSchemaCreate = (
    customSchemaInput: Omit<CustomSchema, "created_at">
  ) => {
    storageUtils.saveCustomSchema(customSchemaInput);
    loadCustomSchemas();
  };

  const getSchemaCategory = (schemaValue: string) => {
    const schema = allSchemas.find((s) => s.value === schemaValue);
    return schema?.category || "user";
  };

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 bg-black transition-opacity duration-300 flex items-center justify-center z-50 p-4 ${
        isOpen ? "bg-opacity-50" : "bg-opacity-0"
      }`}
      style={{ animation: "fadeIn 0.3s ease-out" }}
    >
      <div
        className="bg-white dark:bg-black rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto transform transition-all duration-300"
        style={{ animation: "slideIn 0.3s ease-out" }}
      >
        {/* Header */}
        <div className="bg-teal-600 text-white p-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-white hover:text-black transition-colors"
            >
              <FiArrowLeft /> Saving Segment
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="text-lg font-medium text-black dark:text-white mb-4">
            Enter the Name of the Segment
          </h2>

          {/* Segment Name Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-black dark:text-black mb-2">
              Segment Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., High Value Customers, Active Users"
              value={segmentName}
              onChange={(e) => {
                setSegmentName(e.target.value);
                if (errors.segmentName) {
                  setErrors((prev) => ({ ...prev, segmentName: undefined }));
                }
              }}
              className={`w-full text-black p-3 border rounded-md focus:outline-none focus:ring-2 transition-all duration-200 focus:shadow-md dark:bg-black dark:text-black placeholder-black dark:placeholder-black ${
                errors.segmentName
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
                  : "border-black dark:border-black focus:ring-teal-500 focus:border-teal-500 hover:border-black dark:hover:border-black"
              }`}
            />
            {errors.segmentName && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <span>⚠</span> {errors.segmentName}
              </p>
            )}
            <p className="text-xs text-black dark:text-black mt-1">
              Choose a descriptive name for your audience segment
            </p>
          </div>

          <p className="text-sm text-black dark:text-black mb-4">
            To save your segment, you need to add the schemas to build the query
          </p>

          {/* Legend */}
          <div className="flex gap-4 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <FiUser className="text-green-500" />
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-black">User Traits</span>
            </div>
            <div className="flex items-center gap-2">
              <FiUsers className="text-red-500" />
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-black">Group Traits</span>
            </div>
            <div className="flex items-center gap-2">
              <FiSettings className="text-purple-500" />
              <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
              <span className="text-black"> Custom</span>
            </div>
          </div>

          {/* Schema Selection Box */}
          <div
            className={`border-2 rounded-lg p-4 mb-4 transition-all duration-200 ${
              errors.schemas
                ? "border-red-300 dark:border-red-500 bg-red-50 dark:bg-red-900/20"
                : "border-blue-300 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            }`}
          >
            {selectedSchemas.map((selectedSchema, index) => (
              <div key={index} className="flex items-center gap-2 mb-3 group">
                <span
                  className={`w-3 h-3 rounded-full flex-shrink-0 transition-all duration-200 ${
                    selectedSchema
                      ? getSchemaCategory(selectedSchema) === "user"
                        ? "bg-green-500 shadow-lg shadow-green-500/50"
                        : getSchemaCategory(selectedSchema) === "group"
                        ? "bg-red-500 shadow-lg shadow-red-500/50"
                        : "bg-purple-500 shadow-lg shadow-purple-500/50"
                      : "bg-black dark:bg-black"
                  }`}
                ></span>

                <select
                  value={selectedSchema}
                  onChange={(e) => {
                    updateSchema(index, e.target.value);
                    if (errors.schemas) {
                      setErrors((prev) => ({ ...prev, schemas: undefined }));
                    }
                  }}
                  className="flex-1 p-2.5 border text-black border-black dark:border-black dark:bg-black dark:text-black placeholder-black dark:placeholder-black rounded focus:outline-none focus:ring-2 focus:ring-teal-500 hover:border-black dark:hover:border-black transition-all cursor-pointer"
                >
                  <option value="" className="text-black dark:text-black">
                    {selectedSchema
                      ? "Select schema..."
                      : index === 0
                      ? "Select user trait..."
                      : index === 1
                      ? "Select group trait..."
                      : "Select schema..."}
                  </option>
                  {getAvailableOptions(index).map((option) => (
                    <option
                      key={option.id}
                      value={option.value}
                      className="text-black dark:text-white"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>

                {selectedSchemas.length > 1 && (
                  <button
                    onClick={() => removeSchema(index)}
                    className="text-black hover:text-red-500 dark:text-black dark:hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 opacity-0 group-hover:opacity-100"
                    title="Remove schema"
                  >
                    <FiMinus className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}

            {/* Add new schema button */}
            <button
              onClick={addNewSchema}
              className="flex items-center gap-2 w-full p-2.5 border-2 border-dashed border-black dark:border-black rounded-lg hover:border-teal-500 dark:hover:border-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all group"
            >
              <FiPlus className="text-black dark:text-black group-hover:text-teal-600 dark:group-hover:text-teal-400" />
              <span className="text-sm text-black dark:text-black group-hover:text-teal-600 dark:group-hover:text-teal-400 font-medium">
                Add another schema
              </span>
            </button>
          </div>

          {errors.schemas && (
            <p className="text-red-500 dark:text-red-400 text-sm mb-4 flex items-center gap-1 bg-red-50 dark:bg-red-900/20 p-2 rounded">
              <span>⚠</span> {errors.schemas}
            </p>
          )}

          {/* Custom Schema Actions */}
          <div className="flex gap-2 mb-4">
            {/* Add new schema link */}
            <button
              onClick={addNewSchema}
              className="flex items-center gap-1 text-teal-600 dark:text-teal-400 text-sm hover:underline transition-colors"
            >
              <FiPlus /> Add new schema
            </button>

            <span className="text-black">|</span>

            {/* Create custom schema link */}
            <button
              onClick={() => setIsCustomSchemaModalOpen(true)}
              className="flex items-center gap-1 text-purple-600 dark:text-purple-400 text-sm hover:underline transition-colors"
            >
              <FiSettings /> Create custom schema
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSaveSegment}
              disabled={isLoading}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <FiSave /> Save the Segment
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 px-6 py-2 font-medium transition-colors"
            >
              <FiX /> Cancel
            </button>
          </div>
        </div>
      </div>

      <CustomSchemaModal
        isOpen={isCustomSchemaModalOpen}
        onClose={() => setIsCustomSchemaModalOpen(false)}
        onSave={handleCustomSchemaCreate}
      />
    </div>
  );
}
