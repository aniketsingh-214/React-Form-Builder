import React from 'react';

function FormBuilder({ onAddField }) {
  const fieldTypes = ['text', 'email', 'password', 'number', 'date'];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-5">
        Add Form Fields
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {fieldTypes.map((type) => (
          <button
            key={type}
            onClick={() => onAddField(type)}
            className="w-full text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 border border-transparent rounded-lg px-4 py-2.5 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            + {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FormBuilder;
