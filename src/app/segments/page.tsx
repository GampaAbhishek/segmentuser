"use client";

import { useState, useEffect } from "react";
import { storageUtils, SavedSegment } from "../../utils/localStorage";
import {
  FiArrowLeft,
  FiTrash2,
  FiDownload,
  FiPlus,
  FiSearch,
} from "react-icons/fi";
import Link from "next/link";

export default function SegmentsPage() {
  const [segments, setSegments] = useState<SavedSegment[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredSegments, setFilteredSegments] = useState<SavedSegment[]>([]);

  useEffect(() => {
    loadSegments();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = segments.filter((segment) =>
        segment.segment_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSegments(filtered);
    } else {
      setFilteredSegments(segments);
    }
  }, [searchQuery, segments]);

  const loadSegments = () => {
    const savedSegments = storageUtils.getAllSegments();
    setSegments(savedSegments);
  };

  const deleteSegment = (id: string) => {
    if (window.confirm("Are you sure you want to delete this segment?")) {
      storageUtils.deleteSegment(id);
      loadSegments();
    }
  };

  const exportSegment = (segment: SavedSegment) => {
    const dataStr = JSON.stringify(segment, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${segment.segment_name.replace(/\s+/g, "_")}.json`;
    link.click();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getSchemaCount = (schema: Array<{ [key: string]: string }>) => {
    return schema.length;
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
              >
                <FiArrowLeft /> Back to Home
              </Link>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                Saved Segments
              </h1>
            </div>

            <Link
              href="/"
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-all transform hover:scale-105"
            >
              <FiPlus /> Create New Segment
            </Link>
          </div>

          {/* Search */}
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search segments by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 hover:border-gray-400 dark:hover:border-gray-500 transition-all"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Total Segments
            </h3>
            <p className="text-3xl font-bold text-teal-600">
              {segments.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Search Results
            </h3>
            <p className="text-3xl font-bold text-blue-600">
              {filteredSegments.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Total Schemas
            </h3>
            <p className="text-3xl font-bold text-green-600">
              {segments.reduce(
                (total, segment) => total + getSchemaCount(segment.schema),
                0
              )}
            </p>
          </div>
        </div>

        {/* Segments List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {filteredSegments.length === 0 ? (
            <div className="text-center py-12">
              {segments.length === 0 ? (
                <div>
                  <p className="text-gray-500 text-lg mb-4">
                    No segments saved yet
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105"
                  >
                    <FiPlus /> Create Your First Segment
                  </Link>
                </div>
              ) : (
                <p className="text-gray-500 text-lg">
                  No segments match your search
                </p>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Segment Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Schemas
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Updated
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredSegments.map((segment) => (
                    <tr
                      key={segment.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">
                          {segment.segment_name}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {segment.schema.map((schemaItem, index) => {
                            const [, value] = Object.entries(schemaItem)[0];
                            return (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800"
                              >
                                {value}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(segment.created_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(segment.updated_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => exportSegment(segment)}
                            className="text-blue-600 hover:text-blue-900 p-2 rounded-lg hover:bg-blue-50 transition-all"
                            title="Export segment"
                          >
                            <FiDownload />
                          </button>
                          <button
                            onClick={() => deleteSegment(segment.id)}
                            className="text-red-600 hover:text-red-900 p-2 rounded-lg hover:bg-red-50 transition-all"
                            title="Delete segment"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
