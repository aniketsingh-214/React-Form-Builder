import React from 'react';

function Header({ mode, setMode }) {
  const handleToggle = () => {
    setMode(prevMode => (prevMode === 'edit' ? 'preview' : 'edit'));
  };

  return (
    <header className="bg-gradient-to-r from-blue-50 to-white shadow-lg w-full p-4 flex justify-between items-center rounded-b-xl border-b border-gray-200">
      <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">
        React Form Builder
      </h1>
      <div className="flex items-center space-x-4">
        <span
          className={`font-semibold transition-colors ${
            mode === 'edit' ? 'text-blue-600' : 'text-gray-400'
          }`}
        >
          Edit
        </span>
        <label
          htmlFor="mode-toggle"
          className="relative inline-flex items-center cursor-pointer"
        >
          <input
            type="checkbox"
            id="mode-toggle"
            className="sr-only peer"
            checked={mode === 'preview'}
            onChange={handleToggle}
          />
          <div className="w-14 h-8 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-[4px] after:bg-white after:border-gray-400 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600 shadow-inner"></div>
        </label>
        <span
          className={`font-semibold transition-colors ${
            mode === 'preview' ? 'text-blue-600' : 'text-gray-400'
          }`}
        >
          Preview
        </span>
      </div>
    </header>
  );
}

export default Header;
