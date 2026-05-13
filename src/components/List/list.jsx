import "./list.css";

export default function List({ items, onDelete, onMove, onDoubleClick }) {
  if (!items || items.length === 0) {
    return <p>No hay elementos</p>;
  }

  return (
    <ul>
      {items.map((item, index) => (
        <li
          key={item.id}
          onDoubleClick={() => onDoubleClick(item)}
        >
          {item.name} | {item.category} | {item.completed ? "Si" : "No"}

          <button onClick={() => onDelete(item.id)}>
            Borrar
          </button>

          <button
            disabled={index === 0}
            onClick={() => onMove(index, "up")}
          >
            Subir
          </button>

          <button
            disabled={index === items.length - 1}
            onClick={() => onMove(index, "down")}
          >
            Bajar
          </button>
        </li>
      ))}
    </ul>
  );
}
