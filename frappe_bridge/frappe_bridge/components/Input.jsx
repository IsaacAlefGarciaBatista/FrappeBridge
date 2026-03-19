import { FieldBase } from "./FieldBase.jsx";

export function Input({
  type = "text",
  value,
  onChange,
  placeholder,
  disabled,
  readOnly,
  ...rest
}) {
  const inputValue = value ?? "";

  return (
    <FieldBase {...rest}>
      <input
        type={type}
        className="form-control input-sm"
        value={inputValue}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
      />
    </FieldBase>
  );
}