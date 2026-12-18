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

const initialValues = { name: "", email: "", subject: "", message: "", _gotcha: "" };

function validate(v) {
  return {
    name: v.name.trim() ? "" : "Please enter your name.",
    email: !v.email.trim()
      ? "Please enter your email address."
      : isValidEmail(v.email)
      ? ""
      : "Please enter a valid email address, like name@example.com.",
    subject: v.subject.trim() ? "" : "Please add a subject.",
    message: !v.message.trim()
      ? "Please enter a message."
      : v.message.trim().length < 10
      ? "Please add a little more detail (at least 10 characters)."
      : "",
  };
}

async function submit(v) {
  await sendFormSubmission(
    {
      Name: v.name.trim(),
      Email: v.email.trim(),
      Subject: v.subject.trim(),
      Message: v.message.trim(),
    },
    {
      subject: `NextGen Contact: ${v.subject.trim()}`,
      replyTo: v.email.trim(),
    }
  );
}

export default function Contact() {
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
        <a href={`mailto:${ORG.email}`} className="break-all text-brand-800 hover:underline">
          {ORG.email}
        </a>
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

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-700">
              Contact Us
            </p>
            <h2 id="contact-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Have questions about our programs? We&apos;d love to hear from
              you. Reach out to us directly or fill out the contact form.
            </p>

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
                errorText={serverError}
              />

              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                <p className="text-sm text-gray-500">
                  Fields marked <span className="text-red-700" aria-hidden="true">*</span>
                  <span className="sr-only">with an asterisk</span> are required.
                </p>
                <Honeypot value={values._gotcha} onChange={handleChange} />

                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField {...fieldProps("name")} label="Name" required autoComplete="name" />
                  <TextField
                    {...fieldProps("email")}
                    type="email"
                    label="Email"
                    required
                    autoComplete="email"
                    inputMode="email"
                  />
                </div>
                <TextField {...fieldProps("subject")} label="Subject" required maxLength={150} />
                <TextField
                  {...fieldProps("message")}
                  as="textarea"
                  rows={5}
                  label="Message"
                  required
                  maxLength={5000}
                />

                <SubmitButton submitting={status === "submitting"} submittingText="Sending…">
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
