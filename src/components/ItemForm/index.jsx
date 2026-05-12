import { useState } from "react";
import "./ItemForm.css";
export default function ItemForm({ onAddItem }) {
  const initialState = {
    name: "",
    category: "Trabajo",
    completed: false,
  };

  const [formData, setFormData] = useState(initialState);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name.trim()) return;

    const newItem = {
      id: Date.now(),
      ...formData,
    };

    onAddItem(newItem);

    setFormData(initialState);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear elemento</h2>

      <div>
        <label>Nombre:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Categoría:</label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Trabajo">Trabajo</option>
          <option value="Personal">Personal</option>
          <option value="Estudio">Estudio</option>
        </select>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="completed"
            checked={formData.completed}
            onChange={handleChange}
          />

          Completado
        </label>
      </div>

      <button type="submit">Agregar</button>
    </form>
  );
}