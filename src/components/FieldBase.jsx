export function FieldBase({
  label,
  error,
  description,
  required,
  children,
  className = ""
}) {
  return (
    <div className={`form-group frappe-control ${error ? "has-error" : ""} ${className}`}>
      
      {label && (
        <label className="control-label">
          {label}
          {required && (
            <span className="text-danger ml-1">
              *
            </span>
          )}
        </label>
      )}

      {children}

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
