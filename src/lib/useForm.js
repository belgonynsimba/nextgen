import { useRef, useState } from "react";

/**
 * Small form-state helper shared by the Contact and Partnership forms.
 *
 * @param {object}   initialValues
 * @param {function} validate  (values) => { fieldName: "error message" }
 * @param {function} onSubmit  async (values) => void; throw to show an error
 */
export function useForm(initialValues, validate, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const formRef = useRef(null);

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    // Clear a field's error as soon as the user fixes it.
    if (errors[name]) {
      const next = validate({ ...values, [name]: value });
      setErrors((e) => ({ ...e, [name]: next[name] }));
    }
    if (status === "success" || status === "error") setStatus("idle");
  };

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    if (type === "checkbox") {
      const current = Array.isArray(values[name]) ? values[name] : [];
      setField(
        name,
        checked ? [...current, value] : current.filter((x) => x !== value)
      );
    } else {
      setField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    if (!name || values[name] === undefined) return;
    const next = validate(values);
    setErrors((prev) => ({ ...prev, [name]: next[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    const found = validate(values);
    const hasErrors = Object.values(found).some(Boolean);
    setErrors(found);

    if (hasErrors) {
      setStatus("idle");
      // Move keyboard / screen-reader focus to the first invalid field.
      const first = Object.keys(found).find((k) => found[k]);
      const el = formRef.current?.querySelector(`[name="${first}"]`);
      el?.focus();
      return;
    }

    // Honeypot: real users never fill this hidden field.
    if (values._gotcha) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      await onSubmit(values);
      setValues(initialValues);
      setErrors({});
      setStatus("success");
    } catch (err) {
      setServerError(
        err?.message || "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  };

  return {
    values,
    errors,
    status,
    serverError,
    formRef,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
