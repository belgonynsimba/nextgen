import { useState } from "react";
import {
  Heart,
  Target,
  Users,
  Lightbulb,
  Award,
  Star,
  Crown,
  Gem,
  Diamond,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Handshake,
} from "lucide-react";
import Button from "../components/ui/Button";
import { PageHero, Section, SectionHeading, FeatureCard } from "../components/ui/Section";
import PartnerButton from "../components/ui/PartnerButton";

const whyDonateReasons = [
  {
    icon: Target,
    title: "Deliver a Big Impact",
    description:
      "Your gift creates a measurable and lasting impact. NextGen equips students with the technical skills, industry certifications, and career support needed to secure jobs in fields like IT Support, Cybersecurity, and Software Development. Every donation directly funds tuition-free training, certification exam vouchers, mentorship, and internships.",
  },
  {
    icon: Users,
    title: "Make Communities Stronger",
    description:
      "Your support helps build stronger, more resilient communities. By empowering underserved young adults to achieve professional success, you help them secure better jobs, support their families, and reinvest in their communities. Donating to NextGen means putting your values into action by backing a nonprofit that drives real change at the local and national level.",
  },
  {
    icon: Heart,
    title: "Enjoy a Powerful Way to Give Back",
    description:
      "Every dollar you contribute has a direct and transformative effect. Your generosity provides motivated young adults with access to training, mentorship, and the resources they need to launch meaningful careers. You're not just giving back — you're paving the way for the next generation of leaders.",
  },
  {
    icon: Lightbulb,
    title: "Open Doors for Deserving Young People",
    description:
      "Millions of talented young adults remain disconnected from career opportunities despite their drive to succeed. Your donation helps bridge that gap by removing financial barriers, funding certifications, and connecting students with pathways into the workforce. Together, we can unlock opportunity and create a brighter future for all.",
  },
];

const donorTiers = [
  {
    name: "Member",
    range: "$1,000 – $4,999",
    icon: Award,
    color: "bg-slate-100 text-slate-800",
    benefits: [
      "Recognition in the Annual Impact Report",
      "Quarterly updates on Academy milestones and scholar achievements",
      "Invitations to graduation ceremonies and select student showcases",
    ],
  },
  {
    name: "Bronze",
    range: "$5,000 – $9,999",
    icon: Star,
    color: "bg-amber-100 text-amber-900",
    benefits: [
      "Recognition in the Annual Impact Report",
      "Quarterly updates highlighting student projects and success stories",
      "Invitations to graduation ceremonies and select student showcases",
      "Invitation to Local Academy Tours",
    ],
  },
  {
    name: "Silver",
    range: "$10,000 – $24,999",
    icon: Award,
    color: "bg-gray-200 text-gray-800",
    benefits: [
      "Recognition in the Annual Impact Report",
      "Quarterly updates highlighting student projects and success stories",
      "Invitation to Local Academy Tours",
      "Personalized Letter from a NextGen Scholar expressing impact",
    ],
  },
  {
    name: "Gold",
    range: "$25,000 – $49,999",
    icon: Crown,
    color: "bg-gold-100 text-gold-600",
    benefits: [
      "Recognition in the Annual Impact Report",
      "Quarterly updates highlighting student projects and success stories",
      "Invitation to Local Academy Tours",
      "Personalized Letter from a NextGen Scholar expressing impact",
      "Invitation to Exclusive Scholar & Donor Appreciation Reception",
      "Recognition on NextGen's online Donor Spotlight page",
      "Opportunity to connect with Academy leadership and faculty",
    ],
  },
  {
    name: "Platinum",
    range: "$50,000 – $99,999",
    icon: Gem,
    color: "bg-brand-100 text-brand-800",
    benefits: [
      "Recognition in Annual Impact Report and Quarterly Updates",
      "Invitations to local events, workshops, and Academy tours",
      "Personalized Scholar Impact Letter",
      "Invitation to Donor Appreciation Reception",
      "Access to Leadership Briefing Calls with Academy Executives",
    ],
  },
  {
    name: "Sapphire",
    range: "$100,000 – $249,999",
    icon: Diamond,
    color: "bg-indigo-100 text-indigo-800",
    benefits: [
      "Recognition in Annual Impact Report and Quarterly Updates",
      "Special invitations to Academy events and graduations",
      "Invitations to local tours and student project showcases",
      "Personalized Scholar Impact Letter",
      "Invitation to Donor Appreciation Reception",
      "Annual NextGen Leadership & Impact Tour",
    ],
  },
  {
    name: "Diamond",
    range: "$250,000+",
    icon: Diamond,
    color: "bg-purple-100 text-purple-800",
    benefits: [
      "Recognition in Annual Impact Report and Quarterly Updates",
      "Special invitations to Academy events and graduations",
      "Invitations to local tours and student project showcases",
      "Personalized Scholar Impact Letter",
      "Invitation to Donor Appreciation Reception",
      "Annual NextGen Leadership & Impact Tour",
      "Custom Stewardship and Recognition Opportunities (e.g., naming a program or scholarship)",
    ],
  },
  {
    name: "Founder's Circle",
    range: "$1,000,000+",
    icon: Crown,
    color: "bg-red-100 text-red-800",
    benefits: [
      "Recognition in Annual Impact Report and Quarterly Updates",
      "Special invitations to Academy events and graduations",
      "Invitations to local tours and student project showcases",
      "Personalized Scholar Impact Letter",
      "Invitation to Donor Appreciation Reception",
      "Annual NextGen Leadership & Impact Tour",
      "Custom Stewardship and Recognition Opportunities",
      "Exclusive engagement with thought leaders in STEM education, workforce development, and social impact initiatives",
    ],
  },
];

const impactAmounts = [
  { amount: "$50", label: "Certification voucher" },
  { amount: "$500", label: "Student support services" },
  { amount: "$1,000", label: "Full program scholarship" },
  { amount: "$5,000", label: "Cohort sponsorship" },
];

const impactChecklist = [
  "100% tuition-free training programs",
  "Industry-recognized certifications",
  "Professional mentorship and support",
  "Career placement assistance",
];

const GetInvolved = () => {
  const [openTier, setOpenTier] = useState(null);

  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Become a Donor"
        subtitle="Make Real Opportunity Possible"
        actions={
          <>
            <Button to="/donate#contact" variant="gold" size="lg">
              Contact Us to Support <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <PartnerButton variant="outline-light" size="lg">
              <Handshake className="h-5 w-5" aria-hidden="true" />
              Become a Partner
            </PartnerButton>
          </>
        }
      >
        <p>
          NextGen Scholars Academy empowers untapped talent to gain the skills
          needed for high-demand jobs and transform the future of work. Donors
          like you make it possible.
        </p>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Why give" title="Why Donate to NextGen Scholars Academy?">
          <p>Your support creates lasting impact and transforms lives.</p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {whyDonateReasons.map((r) => (
            <FeatureCard key={r.title} icon={r.icon} title={r.title} tone="muted">
              {r.description}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section id="opportunity-society" tone="brand">
        <SectionHeading eyebrow="Leadership giving" title="The Opportunity Society">
          <p>
            A community of visionary donors dedicated to empowering the next
            generation of leaders.
          </p>
          <p className="text-base">
            The Opportunity Society brings together philanthropic individuals,
            families, and organizations who believe in breaking barriers and
            expanding access to education and career opportunities. We welcome
            any donor giving $1,000 or more annually into this leadership
            circle.
          </p>
        </SectionHeading>

        <ul className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {donorTiers.map((tier, index) => {
            const isOpen = openTier === index;
            const panelId = `tier-panel-${index}`;
            return (
              <li
                key={tier.name}
                className={`rounded-2xl bg-white shadow-sm ring-1 transition ${
                  isOpen ? "ring-2 ring-brand-600" : "ring-gray-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenTier(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full flex-col items-center rounded-2xl p-6 text-center"
                >
                  <span className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full ${tier.color}`}>
                    <tier.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-lg font-bold text-gray-900">{tier.name}</span>
                  <span className="font-semibold text-brand-800">{tier.range}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm text-gray-600">
                    {isOpen ? "Hide benefits" : "View benefits"}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
                {isOpen && (
                  <ul id={panelId} className="space-y-2 px-6 pb-6">
                    {tier.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-700" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Your impact" title="Help us close the Opportunity Divide">
              <p>
                Your support empowers the next generation of technology and STEM
                leaders. Every donation helps us provide tuition-free training,
                industry certifications, and career support to underserved young
                adults.
              </p>
            </SectionHeading>
            <ul className="-mt-4 space-y-3">
              {impactChecklist.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-700" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-brand-50 p-8 shadow-sm ring-1 ring-brand-100">
            <h3 className="text-center text-2xl font-bold text-gray-900">Make Your Impact</h3>
            <p className="mt-1 text-center text-gray-600">Every dollar makes a difference</p>
            <dl className="my-8 grid grid-cols-2 gap-6">
              {impactAmounts.map((i) => (
                <div key={i.amount} className="text-center">
                  <dt className="text-2xl font-bold text-brand-800">{i.amount}</dt>
                  <dd className="text-sm text-gray-600">{i.label}</dd>
                </div>
              ))}
            </dl>
            <Button to="/donate#contact" className="w-full" size="lg">
              Contact Us to Support <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
};

export default GetInvolved;
