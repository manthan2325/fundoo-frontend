// Label + input + inline error, used by every auth form.
export default function FormField({ label, name, error, children, ...inputProps }) {
  const errorId = `${name}-error`;
  return (
    <label className="field">
      <span>{label}</span>
      {children || (
        <input
          name={name}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
        />
      )}
      {error && (
        <small id={errorId} className="field-error" role="alert">
          {error}
        </small>
      )}
    </label>
  );
}
