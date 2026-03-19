export function Checkbox({
  label,
  value,
  onChange,
  disabled,
  description,
  error,
  className = ""
}) {
  return (
    <div className={`checkbox frappe-control ${className}`}>
      <label className={disabled ? "disabled" : ""}>
        <input
          type="checkbox"
          checked={!!value}
          onChange={(e) => onChange?.(e.target.checked)}
          disabled={disabled}
          className="input-with-feedback"
        />

        <span className="label-area font-md ml-2">
          {label}
        </span>
      </label>

      {description && (
        <p className="help-box small text-muted">
          {description}
        </p>
      )}

      {error && (
        <p className="help-box small text-danger">
          {error}
        </p>
      )}
    </div>
  );
}