export default function Input({
  type = "text",
  value,
  onChange,
  label,
  name,
  placeholder
}) {
  return (
    <div>
        {label && <label htmlFor={name}>{label}</label>}      <input
        id={name}
        name={name}
        type={type}
        value={type === "checkbox" ? undefined : value}
        checked={type === "checkbox" ? value : undefined}
        onChange={onChange}
        placeholder={type === "text" ? placeholder : undefined}
      />
    </div>
  )
}