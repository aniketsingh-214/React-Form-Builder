import React from 'react';

function FormField({ field, isEditMode, onUpdate }) {
  if (isEditMode) {
    return (
      <div className="mb-5">
        <input
          type="text"
          value={field.label}
          onChange={(e) => onUpdate(field.id, { label: e.target.value })}
          className="w-full p-2 mb-2 border-b-2 border-gray-300 focus:border-blue-500 outline-none bg-gray-50 rounded-md text-gray-800 placeholder-gray-400 transition-colors"
        />
        <input
          type={field.type}
          placeholder={field.placeholder}
          className="w-full p-3 bg-gray-100 border border-gray-200 rounded-lg pointer-events-none text-gray-600"
          disabled
        />
      </div>
    );
  }

  return (
    <div className="mb-6">
      <label
        htmlFor={`field-${field.id}`}
        className="block text-sm font-semibold mb-2 text-gray-700"
      >
        {field.label}
      </label>
      <input
        type={field.type}
        id={`field-${field.id}`}
        name={`field-${field.id}`}
        placeholder={field.placeholder}
        required
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none shadow-sm transition-shadow duration-200 placeholder-gray-400"
        style={{
          color: 'inherit',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
        }}
      />
    </div>
  );
}

export default FormField;
