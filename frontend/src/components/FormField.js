import React from "react";

export function FormField({ label, helper, error, children, testId }) {
  return (
    <label className="flex flex-col gap-1.5" data-testid={testId ? `${testId}-wrap` : undefined}>
      <span className="text-[13px] font-medium" style={{ color: "var(--ic-dark)" }}>{label}</span>
      {children}
      {helper && !error && (
        <span className="text-[12px]" style={{ color: "var(--ic-muted)" }}>{helper}</span>
      )}
      {error && (
        <span className="text-[12px]" data-testid={testId ? `${testId}-error` : undefined} style={{ color: "#B42318" }}>{error}</span>
      )}
    </label>
  );
}

export default FormField;
