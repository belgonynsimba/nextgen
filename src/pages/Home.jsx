import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  Handshake,
  Layers,
  Users,
  Wrench,
} from "lucide-react";
import Hero from "../components/Hero";
import Contact from "../components/Contact";
import ApplyButton from "../components/ui/ApplyButton";
import Button from "../components/ui/Button";
import { Section, SectionHeading } from "../components/ui/Section";
import { CAREER_PATHWAYS } from "../data/programs";
import PartnerButton from "../components/ui/PartnerButton";

// Key facts — each one is stated elsewhere on the site.
const highlights = [
  { icon: GraduationCap, title: "100% tuition-free", text: "Training, mentorship, and career support at no cost." },
  { icon: Layers, title: "Five career pathways", text: "IT support, systems, cybersecurity, software, and networking." },
  { icon: CalendarCheck, title: "Completed in a year", text: "A structured, three-phase job training program." },
  { icon: Award, title: "Certification vouchers", text: "Access to exams such as CompTIA A+, Network+, and Security+." },
];

const programs = [
  {
    icon: Wrench,
    title: "Technical Skills Training",
    items: [
      "Help Desk (IT Support)",
      "System Administration",
      "Cybersecurity",
      "Software & Web Development",
      "Network Administration",
    ],
  },
  {
    icon: Briefcase,
    title: "Career Development",
    items: ["Resume Writing", "Interview Preparation", "Networking Skills", "Professional Etiquette"],
  },
  {
    icon: Users,
    title: "Mentorship & Support",
    items: ["One-on-One Mentoring", "Industry Connections", "Career Guidance", "Alumni Network"],
  },
];

const provenPathSteps = [
  {
    number: "1",
    title: "Train",
    description:
      "Through skills-first training across our five Career Pathways — students build both technical expertise and essential soft skills. Training is delivered through a combination of virtual learning, in-person sessions, and hands-on projects, ensuring students are prepared for real-world challenges.",
  },
  {
    number: "2",
    title: "Experience",
    description:
      "Students put their learning into practice through internships and projects with our corporate partners. These opportunities provide practical, real-world exposure to professional environments, giving students the confidence and experience they need to thrive.",
  },
  {
    number: "3",
    title: "Access",
    description:
      "Graduates leave NextGen Scholars Academy ready to take the next step — whether pursuing higher education, securing certifications, or entering the workforce. With personalized coaching, career placement support, and a strong alumni network, our scholars gain the connections, confidence, and access to opportunities that lead to lasting success.",
  },
];

const Home = () => {
  return (
    <>
      <Hero />

      {/* Highlights */}
      <section aria-label="Program highlights" className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="grid divide-y divide-gray-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {highlights.map((h) => (
              <li key={h.title} className="flex gap-4 py-6 sm:px-4 lg:py-8">
                <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <h.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">{h.title}</p>
                  <p className="mt-1 text-sm text-gray-600">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission */}
      <Section tone="brand">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-700">Our Mission</p>
          <p className="text-xl leading-relaxed text-gray-800 sm:text-2xl sm:leading-relaxed">
            NextGen Scholars Academy is a nonprofit dedicated to unlocking
            opportunities for underserved and underrepresented youth including
            immigrants and refugees. Through career pathways, mentorship, and
            hands-on learning, we prepare tomorrow&apos;s leaders for success in
            higher education and high-demand careers.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-800 hover:underline"
          >
            Learn more about us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* Proven Path */}
      <Section>
        <SectionHeading eyebrow="How it works" title="Our Proven Path">
          <p>
            Reimagine your future in three steps with NextGen Scholars
            Academy&apos;s Career Pathways.
          </p>
        </SectionHeading>
        <ol className="grid gap-8 md:grid-cols-3">
          {provenPathSteps.map((step) => (
            <li key={step.number} className="relative rounded-2xl border border-gray-200 bg-white p-8 pt-10 shadow-sm">
              <span
                className="absolute -top-5 left-8 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-800 text-lg font-bold text-white ring-4 ring-white"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <h3 className="text-2xl font-bold text-brand-800">
                <span className="sr-only">Step {step.number}: </span>
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-gray-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Career pathways */}
      <Section tone="muted">
        <SectionHeading eyebrow="Career Pathways" title="Train for an in-demand career">
          <p>
            NextGen Scholars Academy offers training across five in-demand
            career pathways tailored to meet the needs of today&apos;s job
            market and of our corporate partners.
          </p>
        </SectionHeading>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {CAREER_PATHWAYS.map((p) => (
            <li key={p.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600">
                <span className="font-medium text-gray-700">Careers: </span>
                {p.careers}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Button to="/students" variant="outline">
            Explore the pathways <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>

      {/* Programs */}
      <Section>
        <SectionHeading eyebrow="What you'll gain" title="Our Programs" />
        <div className="grid gap-8 md:grid-cols-3">
          {programs.map((program) => (
            <div key={program.title} className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-800 text-white">
                <program.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900">{program.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {program.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Audience CTAs */}
      <Section tone="dark">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 sm:p-10">
            <GraduationCap className="h-10 w-10 text-gold-300" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">For Students</h2>
            <p className="mt-3 flex-1 text-lg leading-relaxed text-blue-100">
              Get the skills, mentorship, and support you need to launch your
              career in technology — 100% tuition-free.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ApplyButton variant="gold">Become a Student</ApplyButton>
              <Button to="/apply" variant="outline-light">
                How to apply
              </Button>
            </div>
          </div>
          <div className="flex flex-col rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 sm:p-10">
            <Handshake className="h-10 w-10 text-gold-300" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">For Employers &amp; Partners</h2>
            <p className="mt-3 flex-1 text-lg leading-relaxed text-blue-100">
              Gain access to a diverse, motivated, and skilled pipeline of
              talent — and help close the opportunity gap.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PartnerButton variant="gold">Become a Partner</PartnerButton>
              <Button to="/partners" variant="outline-light">
                Why partner with us
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Contact />
    </>
  );
};

export default Home;
