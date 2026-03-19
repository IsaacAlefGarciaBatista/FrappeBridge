import { FieldBase } from "./FieldBase.jsx";

export function Select({
  options = [],
  value,
  onChange,
  disabled,
  placeholder,
  ...rest
}) {
  const inputValue = value ?? "";

  return (
    <FieldBase {...rest}>
      <select
        className="form-control input-sm"
        value={inputValue}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {options.map((opt, idx) => {
          const val = typeof opt === "object" ? opt.value : opt;
          const label = typeof opt === "object" ? opt.label : opt;

          return (
            <option key={idx} value={val}>
              {label}
            </option>
          );
        })}
      </select>
    </FieldBase>
  );
}