import { FieldBase } from "./FieldBase.jsx";

export function TextArea({
  value,
  onChange,
  rows = 3,
  placeholder,
  disabled,
  readOnly,
  ...rest
}) {
  const inputValue = value ?? "";

  return (
    <FieldBase {...rest}>
      <textarea
        className="form-control frappe-bridge-textarea"
        value={inputValue}
        onChange={(e) => onChange?.(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
      />
    </FieldBase>
  );
}