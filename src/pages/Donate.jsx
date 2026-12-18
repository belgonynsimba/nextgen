import { useState } from "react";
import {
  Calendar,
  CalendarSync,
  CheckCircle2,
  Heart,
  ArrowRight,
  Gift,
  Star,
  Award,
  Info,
  Mail,
  Phone,
} from "lucide-react";
import { PageHero, Section, SectionHeading } from "../components/ui/Section";
import { ORG } from "../config/site";

/*
 * NOTE: No payment processor is connected yet. This page lets donors choose an
 * amount and then shows how to complete the gift by contacting the Academy.
 * Connecting a processor (e.g. Stripe, PayPal Giving, Givebutter) is a separate
 * project that requires an account owned by the organization.
 */

const suggestedAmounts = [50, 500, 1000, 5000];

const impactExamples = [
  { amount: 50, impact: "Certification voucher", icon: Award },
  { amount: 500, impact: "Student support services", icon: Heart },
  { amount: 1000, impact: "Full program scholarship", icon: Star },
  { amount: 5000, impact: "Complete training program for one student", icon: Gift },
];

const formatUsd = (n) => `$${Number(n).toLocaleString("en-US")}`;

const toggleBase =
  "flex items-center justify-center gap-3 rounded-xl border-2 p-5 text-center font-semibold transition";
const toggleOn = "border-brand-800 bg-brand-800 text-white shadow-sm";
const toggleOff = "border-gray-200 bg-white text-gray-800 hover:border-brand-400 hover:bg-brand-50";

const Donate = () => {
  const [donationType, setDonationType] = useState("one-time");
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const finalAmount = customAmount ? parseInt(customAmount, 10) : selectedAmount;

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount("");
    setError("");
    setSubmitted(null);
  };

  const handleCustomAmountChange = (e) => {
    const value = e.target.value.replace(/[^\d]/g, "");
    setCustomAmount(value);
    setSelectedAmount(null);
    setError("");
    setSubmitted(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!finalAmount || finalAmount <= 0) {
      setError("Please select or enter a donation amount.");
      document.getElementById("custom-amount")?.focus();
      return;
    }
    setSubmitted({ amount: finalAmount, type: donationType });
  };

  const mailSubject = submitted
    ? encodeURIComponent(
        `Donation inquiry: ${submitted.type === "monthly" ? "monthly" : "one-time"} gift of ${formatUsd(submitted.amount)}`
      )
    : "";

  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Support NextGen Scholars Academy"
        subtitle="Invest in the Next Generation of Leaders"
      >
        <p>
          Your support helps NextGen Scholars Academy provide life-changing
          opportunities for students to succeed in education and careers.
        </p>
      </PageHero>

      <Section>
        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Choose your donation</h2>
            <p className="mt-2 text-lg text-gray-600">Make a difference in the lives of future leaders</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            <fieldset>
              <legend className="mb-4 text-lg font-semibold text-gray-900">Frequency</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  aria-pressed={donationType === "one-time"}
                  onClick={() => { setDonationType("one-time"); setSubmitted(null); }}
                  className={`${toggleBase} ${donationType === "one-time" ? toggleOn : toggleOff}`}
                >
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                  One-time
                </button>
                <button
                  type="button"
                  aria-pressed={donationType === "monthly"}
                  onClick={() => { setDonationType("monthly"); setSubmitted(null); }}
                  className={`${toggleBase} ${donationType === "monthly" ? toggleOn : toggleOff}`}
                >
                  <CalendarSync className="h-5 w-5" aria-hidden="true" />
                  Monthly
                </button>
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 text-lg font-semibold text-gray-900">Suggested gift amounts (USD)</legend>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {suggestedAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    aria-pressed={selectedAmount === amount}
                    onClick={() => handleAmountSelect(amount)}
                    className={`rounded-xl border-2 px-3 py-5 text-center transition ${
                      selectedAmount === amount ? toggleOn : toggleOff
                    }`}
                  >
                    <span className="block text-2xl font-bold">{formatUsd(amount)}</span>
                    <span className="mt-1 block text-sm opacity-90">
                      {impactExamples.find((ex) => ex.amount === amount)?.impact}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="custom-amount" className="mb-3 block text-lg font-semibold text-gray-900">
                Or enter your own amount
              </label>
              <div className="relative max-w-sm">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-500" aria-hidden="true">
                  $
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  id="custom-amount"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  placeholder="e.g., 250"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "amount-error" : undefined}
                  className={`w-full rounded-xl border-2 py-3.5 pl-10 pr-16 text-xl font-bold text-gray-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600 ${
                    error ? "border-red-600" : "border-gray-300"
                  }`}
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-gray-500" aria-hidden="true">
                  USD
                </span>
              </div>
              {error && (
                <p id="amount-error" className="mt-2 text-sm text-red-700">
                  {error}
                </p>
              )}
            </div>

            {finalAmount > 0 && !submitted && (
              <div className="flex items-center gap-3 rounded-xl border-l-4 border-green-600 bg-green-50 p-5">
                <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-green-700" aria-hidden="true" />
                <p className="font-semibold text-green-900">
                  Selected: {donationType} donation of {formatUsd(finalAmount)}
                </p>
              </div>
            )}

            <div className="flex items-center gap-3 rounded-xl border-l-4 border-brand-600 bg-brand-50 p-5">
              <Heart className="h-6 w-6 flex-shrink-0 text-brand-800" aria-hidden="true" />
              <p className="text-gray-700">
                Every gift, big or small, helps us empower the next generation
                of leaders and create lasting impact in communities.
              </p>
            </div>

            <div aria-live="polite">
              {submitted && (
                <div className="rounded-xl border border-gold-200 bg-gold-50 p-6">
                  <div className="flex gap-3">
                    <Info className="mt-0.5 h-6 w-6 flex-shrink-0 text-gold-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-gray-900">
                        Thank you for choosing to give {formatUsd(submitted.amount)}
                        {submitted.type === "monthly" ? " per month" : ""}!
                      </p>
                      <p className="mt-1 text-gray-700">
                        Online payments are not available yet. To complete your
                        gift, please contact us and we&apos;ll help you finish it.
                      </p>
                      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                        <a
                          href={`mailto:${ORG.email}?subject=${mailSubject}`}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-800 px-5 py-2.5 font-semibold text-white hover:bg-brand-900"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Email us
                        </a>
                        <a
                          href={ORG.phoneHref}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-brand-800 px-5 py-2.5 font-semibold text-brand-800 hover:bg-brand-50"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          {ORG.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-green-700 px-10 py-4 text-lg font-bold text-white shadow-sm transition hover:bg-green-800"
              >
                Donate Now
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </Section>

      <Section tone="brand">
        <SectionHeading eyebrow="Giving" title="Your Impact">
          <p>See how your donation makes a difference in the lives of our scholars.</p>
        </SectionHeading>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {impactExamples.map((ex) => (
            <li key={ex.amount} className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                <ex.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="text-3xl font-bold text-brand-800">{formatUsd(ex.amount)}</p>
              <p className="mt-1 text-gray-600">{ex.impact}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};

export default Donate;
