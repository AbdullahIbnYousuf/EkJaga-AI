import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { useId } from "react";

type BaseFieldProps = {
  error?: string;
  helpText?: string;
  label: string;
  multiline?: boolean;
};

type InsetFieldProps = BaseFieldProps &
  (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

export function InsetField({
  error,
  helpText,
  id,
  label,
  multiline,
  ...props
}: InsetFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helpId = helpText ? `${fieldId}-help` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="field">
      <label htmlFor={fieldId}>{label}</label>
      {multiline ? (
        <textarea
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className="field__control focus-neu"
          id={fieldId}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className="field__control focus-neu"
          id={fieldId}
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {helpText ? (
        <p className="field__help" id={helpId}>
          {helpText}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
