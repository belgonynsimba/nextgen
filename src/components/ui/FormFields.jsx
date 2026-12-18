import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

const inputBase =
  "block w-full rounded-lg border bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600";

function Label({ htmlFor, children, required, optional }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-semibold text-gray-800"
    >
      {children}
      {required && (
        <span className="ml-0.5 text-red-700" aria-hidden="true">
          *
        </span>
      )}
      {optional && (
        <span className="ml-1 font-normal text-gray-500">(optional)</span>
      )}
    </label>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1 text-sm text-red-700">
      <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function TextField({
  id,
  name,
  label,
  error,
  required,
  optional,
  hint,
  as = "input",
  className = "",
  ...props
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") ||
    undefined;
  const Component = as;

  return (
    <div className={className}>
      <Label htmlFor={id} required={required} optional={optional}>
        {label}
      </Label>
      <Component
        id={id}
        name={name}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${inputBase} ${
          error ? "border-red-600" : "border-gray-300"
        } ${as === "textarea" ? "min-h-[8rem] resize-y" : ""}`}
        {...props}
      />
      {hint && (
        <p id={hintId} className="mt-1.5 text-sm text-gray-500">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/** Hidden spam trap. Bots fill it, people never see it. */
export function Honeypot({ value, onChange }) {
  return (
    <div className="hidden" aria-hidden="true">
      <label htmlFor="_gotcha">Leave this field empty</label>
      <input
        id="_gotcha"
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

/** Success / error banner announced to screen readers. */
export function FormStatus({ status, successTitle, successText, errorText }) {
  return (
    <div aria-live="polite" role="status">
      {status === "success" && (
        <div className="mb-6 flex gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-700"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-green-900">{successTitle}</p>
            <p className="mt-1 text-sm text-green-800">{successText}</p>
          </div>
        </div>
      )}
      {status === "error" && (
        <div className="mb-6 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <AlertCircle
            className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-700"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-red-900">
              We couldn&apos;t send your submission
            </p>
            <p className="mt-1 text-sm text-red-800">{errorText}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function SubmitButton({ submitting, children, submittingText }) {
  return (
    <button
      type="submit"
      disabled={submitting}
      aria-disabled={submitting || undefined}
      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-800 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
    >
      {submitting && (
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      )}
      {submitting ? submittingText : children}
    </button>
  );
}
