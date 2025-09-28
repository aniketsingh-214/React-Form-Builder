import React from 'react';
import FormField from './FormField';

function FormPreview({ fields }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted successfully! (Check console for data)');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log('Form Data:', data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white p-6 rounded-xl shadow-md border border-gray-100"
    >
      {fields.map((field) => (
        <FormField key={field.id} field={field} isEditMode={false} />
      ))}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 shadow-md transition-all duration-200"
      >
        Submit Application
      </button>
    </form>
  );
}

export default FormPreview;
