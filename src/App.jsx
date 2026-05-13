import { useState } from "react";
import ItemForm from "./components/ItemForm";
import List from "./components/List";

export default function App() {
  const [items, setItems] = useState([]);

  const addItem = (item) => {
    setItems([...items, item]);
  };

  const onDelete = (id) => {
      setItems(items.filter(item => item.id !== id));
    };

    const onMove = (index, direction) => {
      const newItems = [...items];
      if (direction === "up" && index > 0) {
        [newItems[index], newItems[index - 1]] = [newItems[index - 1], newItems[index]];
      } else if (direction === "down" && index < items.length - 1) {
        [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
      }
      setItems(newItems);
    };
  const onDoubleClick = (item) => {
      setItems(items.map(i => i.id === item.id ? { ...i, completed: !i.completed } : i));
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