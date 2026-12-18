import { CheckCircle2, ClipboardList, Info, MessagesSquare, Rocket, Users } from "lucide-react";
import ApplyButton from "../components/ui/ApplyButton";
import Button from "../components/ui/Button";
import Faq from "../components/ui/Faq";
import Contact from "../components/Contact";
import { PageHero, Section, SectionHeading } from "../components/ui/Section";
import { PROGRAM_PHASES, STUDENT_FAQS } from "../data/programs";
import { STUDENT_APPLICATION_URL } from "../config/site";

// Steps use only what the site already describes about joining the program.
const admissionSteps = [
  {
    icon: ClipboardList,
    title: "Submit your application",
    text: "Complete our online student registration form to let us know you're interested in joining a cohort.",
  },
  {
    icon: MessagesSquare,
    title: "Hear from our team",
    text: "We review every application and reach out by email or phone with next steps.",
  },
  {
    icon: Users,
    title: "Meet Student Services",
    text: "You'll meet our Student Services staff before Orientation Day to ensure you have the guidance you need to start your program ready for success.",
  },
  {
    icon: Rocket,
    title: "Begin your training",
    text: "Start Phase 1 — technical training and skill development through virtual and in-person instruction.",
  },
];

const Apply = () => {
  const formReady = Boolean(STUDENT_APPLICATION_URL);

  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Apply to NextGen Scholars Academy"
        subtitle="Tuition-free career training, mentorship, and internships."
        actions={
          formReady ? (
            <ApplyButton variant="gold" size="lg">
              Start Your Application
            </ApplyButton>
          ) : (
            <Button to="/apply#contact" variant="gold" size="lg">
              Contact Admissions
            </Button>
          )
        }
      >
        <p>
          Join a community of learners and professionals committed to your
          success. Our job training programs are designed to be inclusive and
          supportive, regardless of your background, income, or zip code.
        </p>
      </PageHero>

      {!formReady && (
        <div className="border-b border-gold-200 bg-gold-50">
          <div
            role="note"
            className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-4 text-gray-800 sm:px-6 lg:px-8"
          >
            <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-600" aria-hidden="true" />
            <p>
              Our online application form will be available here soon. In the
              meantime, please use the contact form below and we&apos;ll follow
              up with you about enrollment.
            </p>
          </div>
        </div>
      )}

      {/* Admission steps */}
      <Section>
        <SectionHeading eyebrow="Getting started" title="How to apply" />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {admissionSteps.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-800 font-bold text-white">
                  {i + 1}
                </span>
                <step.icon className="h-6 w-6 text-brand-700" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{step.text}</p>
            </li>
          ))}
        </ol>
        {formReady && (
          <div className="mt-10 text-center">
            <ApplyButton size="lg">Start Your Application</ApplyButton>
          </div>
        )}
      </Section>

      {/* Program structure */}
      <Section tone="muted">
        <SectionHeading eyebrow="Program structure" title="What to expect">
          <p>
            NextGen Scholars Academy&apos;s structured, three-phase job training
            program can be completed in a year.
          </p>
        </SectionHeading>
        <div className="grid gap-6 lg:grid-cols-3">
          {PROGRAM_PHASES.map((phase) => (
            <div key={phase.phase} className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">{phase.phase}</p>
              <h3 className="mt-2 text-xl font-semibold text-gray-900">{phase.title}</h3>
              <ul className="mt-4 space-y-2">
                {phase.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-700" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <Faq items={STUDENT_FAQS} />
          <p className="mt-6 text-center text-gray-600">
            Have another question?{" "}
            <a href="#contact" className="font-semibold text-brand-800 hover:underline">
              Contact us
            </a>
            .
          </p>
        </div>
      </Section>

      <Contact defaultSubject="Student enrollment" />
    </>
  );
};

export default Apply;
