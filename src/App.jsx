import { useState } from "react";
import ItemForm from "./components/ItemForm";

export default function App() {
  const [items, setItems] = useState([]);

  const addItem = (item) => {
    setItems([...items, item]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lista dinámica</h1>

      <ItemForm onAddItem={addItem} />

      <hr />

      <h2>Elementos agregados</h2>

      {items.length === 0 ? (
        <p>No hay elementos</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong> |{" "}
              {item.category} |{" "}
              {item.completed
                ? "Completado"
                : "Pendiente"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}