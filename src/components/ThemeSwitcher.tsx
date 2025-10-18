'use client';

import { useTheme } from '../contexts/ThemeContext';
import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi';

export default function ThemeSwitcher() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const themes = [
    { id: 'light', label: 'Light', icon: FiSun },
    { id: 'dark', label: 'Dark', icon: FiMoon },
    { id: 'system', label: 'System', icon: FiMonitor },
  ] as const;

  return (
    <div className="relative">
      <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-lg p-1 transition-colors">
        {themes.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTheme(id)}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
              ${
                theme === id
                  ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm transform scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-600'
              }
            `}
            title={`Switch to ${label.toLowerCase()} theme`}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}