import { useState } from "react";
import Header from "./components/Header";
import ThemeEditor from "./components/ThemeEditor";
import FormBuilder from "./components/FormBuilder";
import FormField from "./components/FormField";
import FormPreview from "./components/FormPreview";

let fieldIdCounter = 3;

function App() {
  const [mode, setMode] = useState("edit");
  const [theme, setTheme] = useState({
    backgroundColor: "#ffffff",
    textColor: "#000000",
    fontSize: "16",
  });
  const [formFields, setFormFields] = useState([
    {
      id: 1,
      type: "text",
      label: "Full Name",
      placeholder: "Enter your full name",
    },
    {
      id: 2,
      type: "email",
      label: "Email Address",
      placeholder: "example@domain.com",
    },
  ]);

  const addField = (type) => {
    const newField = {
      id: fieldIdCounter++,
      type: type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      placeholder: `Enter value for ${type}`,
    };
    setFormFields([...formFields, newField]);
  };

  const updateField = (id, newProps) => {
    setFormFields(
      formFields.map((field) =>
        field.id === id ? { ...field, ...newProps } : field
      )
    );
  };

  const removeField = (id) => {
    setFormFields(formFields.filter((field) => field.id !== id));
  };

  const handleThemeChange = (e) => {
    const { name, value } = e.target;
    setTheme((prevTheme) => ({ ...prevTheme, [name]: value }));
  };

  const formStyle = {
    backgroundColor: theme.backgroundColor,
    color: theme.textColor,
    fontSize: `${theme.fontSize}px`,
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header mode={mode} setMode={setMode} />
      <main className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {mode === "edit" && (
          <div className="lg:col-span-1 p-6 bg-white rounded-2xl shadow-lg h-fit sticky top-24 border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Form Customizer
            </h2>
            <ThemeEditor theme={theme} onThemeChange={handleThemeChange} />
            <hr className="my-6 border-gray-200" />
            <FormBuilder onAddField={addField} />
          </div>
        )}

        <div className={mode === "edit" ? "lg:col-span-2" : "lg:col-span-3"}>
          <div
            className="p-8 border-2 border-dashed border-gray-300 rounded-2xl bg-white shadow-md transition-all duration-300"
            style={formStyle}
          >
            <h1
              className="text-3xl font-extrabold mb-8"
              style={{ color: theme.textColor }}
            >
              Company Registration Form
            </h1>

            {mode === "edit" ? (
              formFields.map((field) => (
                <div key={field.id} className="relative group mb-6">
                  <FormField
                    field={field}
                    isEditMode={true}
                    onUpdate={updateField}
                  />
                  <button
                    onClick={() => removeField(field.id)}
                    className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                    aria-label="Remove field"
                  >
                    &times;
                  </button>
                </div>
              ))
            ) : (
              <FormPreview fields={formFields} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
