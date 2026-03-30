export default function FormField({ label, error, children, required, hint }) {
  return (
    <div className="form-group">
      <div className="field-heading">
        <label>
          {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
        </label>
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      {children}
      {error && <span className="error-msg">{error}</span>}
    </div>
  )
}
