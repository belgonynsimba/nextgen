import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { ORG } from "../config/site";
import { sendFormSubmission, isValidEmail } from "../lib/formsubmit";
import { useForm } from "../lib/useForm";
import {
  TextField,
  Honeypot,
  FormStatus,
  SubmitButton,
} from "./ui/FormFields";

const CONTACT_SUBJECTS = [
  "General question",
  "Student enrollment",
  "Partnership inquiry",
  "Donation inquiry",
  "Other",
];

// Submissions faster than this are almost certainly automated.
const MIN_FILL_TIME_MS = 2500;

function validate(v) {
  return {
    name: v.name.trim() ? "" : "Please enter your name.",
    email: !v.email.trim()
      ? "Please enter your email address."
      : isValidEmail(v.email)
      ? ""
      : "Please enter a valid email address, like name@example.com.",
    subject: v.subject ? "" : "Please choose a subject.",
    message: !v.message.trim()
      ? "Please enter a message."
      : v.message.trim().length < 10
      ? "Please add a little more detail (at least 10 characters)."
      : "",
  };
}

/**
 * Contact section. Submissions are emailed to FORM_NOTIFICATION_EMAIL via
 * FormSubmit (see src/config/site.js).
 *
 * @param {string} [defaultSubject]  Preselects a subject, e.g. "Donation inquiry".
 * @param {string} [title]           Section heading.
 * @param {React.ReactNode} [intro]  Text shown under the heading.
 */
export default function Contact({
  defaultSubject = "",
  title = "Get in Touch",
  intro = "Have questions about our programs? We'd love to hear from you. Reach out to us directly or fill out the contact form.",
}) {
  // When the form was first shown; used to reject instant bot submissions.
  const [startedAt] = useState(() => Date.now());

  const initialValues = {
    name: "",
    email: "",
    subject: CONTACT_SUBJECTS.includes(defaultSubject) ? defaultSubject : "",
    message: "",
    _gotcha: "",
  };

  async function submit(v) {
    if (Date.now() - startedAt < MIN_FILL_TIME_MS) {
      throw new Error("That was quick! Please wait a moment and try sending again.");
    }
    await sendFormSubmission(
      {
        Name: v.name.trim(),
        Email: v.email.trim(),
        Subject: v.subject,
        Message: v.message.trim(),
        _honey: v._gotcha, // FormSubmit discards submissions where this is filled
      },
      {
        subject: `NextGen Contact: ${v.subject} from ${v.name.trim()}`,
        replyTo: v.email.trim(),
      }
    );
  }

  const { values, errors, status, serverError, formRef, handleChange, handleBlur, handleSubmit } =
    useForm(initialValues, validate, submit);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: (
        <>
          {ORG.address.line1}
          <br />
          {ORG.address.line2}
        </>
      ),
    },
    {
      icon: Phone,
      title: "Phone",
      content: (
        <a href={ORG.phoneHref} className="text-brand-800 hover:underline">
          {ORG.phone}
        </a>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <span className="flex flex-col">
          {ORG.emails.map((email) => (
            <a key={email} href={`mailto:${email}`} className="break-all text-brand-800 hover:underline">
              {email}
            </a>
          ))}
        </span>
      ),
    },
  ];

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: errors[name],
  });

  const submitting = status === "submitting";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-slate-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-700">
              Contact Us
            </p>
            <h2 id="contact-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{intro}</p>

            <ul className="mt-8 space-y-6">
              {contactInfo.map((info) => (
                <li key={info.title} className="flex gap-4">
                  <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-800 text-white">
                    <info.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{info.title}</p>
                    <div className="text-gray-700">{info.content}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
              <FormStatus
                status={status}
                successTitle="Message sent — thank you!"
                successText="Thanks for reaching out. We'll get back to you soon."
                errorText={`${serverError} You can also email us at ${ORG.email} or call ${ORG.phone}.`}
              />

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-busy={submitting || undefined}
                className="space-y-5"
              >
                <p className="text-sm text-gray-500">
                  Fields marked <span className="text-red-700" aria-hidden="true">*</span>
                  <span className="sr-only">with an asterisk</span> are required.
                </p>
                <Honeypot value={values._gotcha} onChange={handleChange} />

                <fieldset disabled={submitting} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <TextField
                      {...fieldProps("name")}
                      label="Name"
                      required
                      autoComplete="name"
                      maxLength={100}
                    />
                    <TextField
                      {...fieldProps("email")}
                      type="email"
                      label="Email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      maxLength={254}
                    />
                  </div>
                  <TextField {...fieldProps("subject")} as="select" label="Subject" required>
                    <option value="" disabled>
                      Choose a subject…
                    </option>
                    {CONTACT_SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </TextField>
                  <TextField
                    {...fieldProps("message")}
                    as="textarea"
                    rows={5}
                    label="Message"
                    required
                    maxLength={5000}
                  />
                </fieldset>

                <SubmitButton submitting={submitting} submittingText="Sending…">
                  Send Message
                </SubmitButton>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
