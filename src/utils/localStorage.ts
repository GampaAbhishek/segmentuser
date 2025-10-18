export interface SavedSegment {
  id: string;
  segment_name: string;
  schema: Array<{ [key: string]: string }>;
  created_at: string;
  updated_at: string;
}

export interface CustomSchema {
  id: string;
  label: string;
  value: string;
  category: "user" | "group" | "custom";
  created_at: string;
}

export const storageUtils = {
  // Get all saved segments
  getAllSegments: (): SavedSegment[] => {
    if (typeof window === "undefined") return [];
    try {
      const segments = localStorage.getItem("saved_segments");
      return segments ? JSON.parse(segments) : [];
    } catch (error) {
      console.error("Error reading segments from localStorage:", error);
      return [];
    }
  },

  // Save a new segment
  saveSegment: (
    segmentData: Omit<SavedSegment, "id" | "created_at" | "updated_at">
  ): SavedSegment => {
    const segments = storageUtils.getAllSegments();
    const newSegment: SavedSegment = {
      ...segmentData,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    segments.push(newSegment);
    localStorage.setItem("saved_segments", JSON.stringify(segments));
    return newSegment;
  },

  // Update an existing segment
  updateSegment: (
    id: string,
    updates: Partial<Pick<SavedSegment, "segment_name" | "schema">>
  ): SavedSegment | null => {
    const segments = storageUtils.getAllSegments();
    const segmentIndex = segments.findIndex((segment) => segment.id === id);

    if (segmentIndex === -1) return null;

    segments[segmentIndex] = {
      ...segments[segmentIndex],
      ...updates,
      updated_at: new Date().toISOString(),
    };

    localStorage.setItem("saved_segments", JSON.stringify(segments));
    return segments[segmentIndex];
  },

  // Delete a segment
  deleteSegment: (id: string): boolean => {
    const segments = storageUtils.getAllSegments();
    const filteredSegments = segments.filter((segment) => segment.id !== id);

    if (filteredSegments.length === segments.length) return false;

    localStorage.setItem("saved_segments", JSON.stringify(filteredSegments));
    return true;
  },

  // Get a specific segment by ID
  getSegmentById: (id: string): SavedSegment | null => {
    const segments = storageUtils.getAllSegments();
    return segments.find((segment) => segment.id === id) || null;
  },

  // Clear all segments
  clearAllSegments: (): void => {
    localStorage.removeItem("saved_segments");
  },

  // Custom Schema Management
  getAllCustomSchemas: (): CustomSchema[] => {
    if (typeof window === "undefined") return [];
    try {
      const schemas = localStorage.getItem("custom_schemas");
      return schemas ? JSON.parse(schemas) : [];
    } catch (error) {
      console.error("Error reading custom schemas from localStorage:", error);
      return [];
    }
  },

  saveCustomSchema: (
    schemaData: Omit<CustomSchema, "created_at">
  ): CustomSchema => {
    const schemas = storageUtils.getAllCustomSchemas();
    const newSchema: CustomSchema = {
      ...schemaData,
      created_at: new Date().toISOString(),
    };

    schemas.push(newSchema);
    localStorage.setItem("custom_schemas", JSON.stringify(schemas));
    return newSchema;
  },

  deleteCustomSchema: (id: string): boolean => {
    const schemas = storageUtils.getAllCustomSchemas();
    const filteredSchemas = schemas.filter((schema) => schema.id !== id);

    if (filteredSchemas.length === schemas.length) return false;

    localStorage.setItem("custom_schemas", JSON.stringify(filteredSchemas));
    return true;
  },

  clearAllCustomSchemas: (): void => {
    localStorage.removeItem("custom_schemas");
  },
};
