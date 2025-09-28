import React from 'react';

function ThemeEditor({ theme, onThemeChange }) {
  return (
    <div className="space-y-6 bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800">Theme Settings</h3>

      <div>
        <label
          htmlFor="backgroundColor"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Background Color
        </label>
        <div className="flex items-center">
          <input
            type="color"
            id="backgroundColor"
            name="backgroundColor"
            value={theme.backgroundColor}
            onChange={onThemeChange}
            className="w-12 h-12 p-1 border border-gray-300 rounded-lg cursor-pointer shadow-sm"
          />
          <span className="ml-3 text-gray-600 font-medium">{theme.backgroundColor}</span>
        </div>
      </div>

      <div>
        <label
          htmlFor="textColor"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Text Color
        </label>
        <div className="flex items-center">
          <input
            type="color"
            id="textColor"
            name="textColor"
            value={theme.textColor}
            onChange={onThemeChange}
            className="w-12 h-12 p-1 border border-gray-300 rounded-lg cursor-pointer shadow-sm"
          />
          <span className="ml-3 text-gray-600 font-medium">{theme.textColor}</span>
        </div>
      </div>

      <div>
        <label
          htmlFor="fontSize"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Font Size (px)
        </label>
        <input
          type="range"
          id="fontSize"
          name="fontSize"
          min="12"
          max="24"
          value={theme.fontSize}
          onChange={onThemeChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer transition-colors duration-200"
        />
        <span className="text-sm text-gray-600 font-medium">{theme.fontSize}px</span>
      </div>
    </div>
  );
}

export default ThemeEditor;
