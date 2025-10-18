'use client';

import { useState, useEffect } from 'react';
import { storageUtils } from '../utils/localStorage';
import SegmentSaver from '../components/SegmentSaver';
import ThemeSwitcher from '../components/ThemeSwitcher';
import Link from 'next/link';
import { FiList, FiPlus } from 'react-icons/fi';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [segmentCount, setSegmentCount] = useState(0);

  useEffect(() => {
    const segments = storageUtils.getAllSegments();
    setSegmentCount(segments.length);
  }, [isModalOpen]); // Update count when modal closes

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {/* Header with theme switcher */}
      <div className="absolute top-4 right-4">
        <ThemeSwitcher />
      </div>

      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-md w-full transition-colors duration-300">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">View Audience</h1>
          
          {segmentCount > 0 && (
            <div className="mb-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                You have <span className="font-semibold text-teal-600 dark:text-teal-400">{segmentCount}</span> saved segment{segmentCount !== 1 ? 's' : ''}
              </p>
            </div>
          )}
        
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
            >
              <FiPlus /> Create New Segment
            </button>
            
            {segmentCount > 0 && (
              <Link
                href="/segments"
                className="flex items-center justify-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
              >
                <FiList /> View All Segments ({segmentCount})
              </Link>
            )}
          </div>
        </div>
      </div>

      <SegmentSaver 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}