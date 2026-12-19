import {
  Users,
  Lightbulb,
  Target,
  Scale,
  TrendingUp,
  Shield,
  ArrowRight,
  Monitor,
  Server,
  Code,
  Network,
  Handshake,
  Award,
  UserCheck,
  Star,
  Mail,
  Phone,
} from "lucide-react";
import PartnerButton from "../components/ui/PartnerButton";
import { PageHero, Section, SectionHeading, FeatureCard } from "../components/ui/Section";
import { ORG } from "../config/site";

const valuePropositions = [
  {
    icon: Users,
    title: "A Broader Pipeline of Talent",
    description:
      "Gain access to a diverse pool of candidates you won't find through traditional recruitment channels. Our scholars are trained, motivated, and ready to contribute in fields such as IT Support, System Administration, Cybersecurity, Software & Web Development, and Network Administration.",
  },
  {
    icon: Lightbulb,
    title: "Diversity that Drives Innovation",
    description:
      "Our students bring unique perspectives and lived experiences that fuel creativity and innovation. By building inclusive teams, you strengthen your organization's ability to adapt, grow, and lead in a rapidly evolving marketplace.",
  },
  {
    icon: Target,
    title: "In-Demand Training Solutions",
    description:
      "Our curriculum is designed with employer input and aligned with industry standards. Scholars graduate with both technical certifications and professional skills, ensuring they are ready for entry-level roles and career advancement.",
  },
  {
    icon: Scale,
    title: "Flexible, Scalable Partnership",
    description:
      "Whether you need to fill positions immediately or build a long-term hiring pipeline, NextGen Scholars Academy offers flexible solutions tailored to your business needs.",
  },
  {
    icon: TrendingUp,
    title: "Stronger, More Productive Teams",
    description:
      "Beyond technical expertise, our scholars are equipped with essential professional skills such as communication, teamwork, problem-solving, adaptability, and time management — making them confident, accountable contributors from day one.",
  },
  {
    icon: Shield,
    title: "Effective Screening, Lower Hiring Risk",
    description:
      "Through internships and project collaborations, you get to work directly with potential hires before extending a full-time offer. This hands-on engagement reduces hiring risk and allows training to be shaped by your organization's needs.",
  },
];

const careerPathways = [
  { icon: Monitor, title: "IT Support", description: "Help Desk Technicians, IT Support Specialists" },
  { icon: Server, title: "System Administration", description: "System Administrators, IT Specialists" },
  { icon: Shield, title: "Cybersecurity", description: "Security Analysts, SOC Analysts" },
  { icon: Code, title: "Software & Web Development", description: "Front-End, Back-End, Full-Stack Developers" },
  { icon: Network, title: "Network Administration", description: "Network Administrators, Network Engineers" },
];

const partnerProcess = [
  {
    title: "Fill Out the Interest Form",
    description:
      "Join other forward-thinking businesses! Complete our partner interest form to begin shaping the future of work. By partnering with NextGen Scholars Academy, your company gains access to a smarter hiring strategy and a pipeline of motivated, career-ready talent.",
    icon: Handshake,
  },
  {
    title: "Align Needs",
    description:
      "We kick off the partnership by identifying your company's specific workforce needs. Together, we align commitments, define internship roles, and build a timeline that ensures our scholars' training matches your business goals.",
    icon: Target,
  },
  {
    title: "Train + Match",
    description:
      "Our scholars undergo rigorous training in both professional and technical skills across five Career Pathways: IT Support, System Administration, Cybersecurity, Software & Web Development, and Network Administration. Each student is carefully assessed and matched with the company where they can contribute most effectively.",
    icon: Award,
  },
  {
    title: "Internship Begins",
    description:
      'Gain valuable "try-before-you-hire" experience. During internships, employers have direct access to coach and evaluate interns, while our staff provides wraparound support to ensure performance meets company expectations.',
    icon: UserCheck,
  },
  {
    title: "Hire a Graduate",
    description:
      "At the end of the internship, you'll have the opportunity to hire your NextGen Scholar — with no placement fee. This reduces recruitment time and onboarding costs, while supporting career advancement for talented, diverse professionals.",
    icon: Star,
  },
];

const Partners = () => {
  return (
    <>
      <PageHero
        eyebrow="Corporate Partners"
        title="Reshape the Future of Work with NextGen Scholars Academy"
        actions={
          <PartnerButton variant="gold" size="lg">
            Become a Partner Today
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </PartnerButton>
        }
      >
        <p>
          Partnering with NextGen Scholars Academy gives companies access to a
          diverse, motivated, and skilled pipeline of talent. Together, we can
          close the opportunity gap and prepare the next generation of
          professionals to meet today&apos;s workforce demands.
        </p>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Why partner" title="How NextGen Scholars Academy Adds Value to Your Company">
          <p>Transform your hiring strategy with access to diverse, skilled talent.</p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {valuePropositions.map((v) => (
            <FeatureCard key={v.title} icon={v.icon} title={v.title} tone="muted">
              {v.description}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section tone="brand">
        <SectionHeading eyebrow="Talent pipeline" title="In-Demand Training Solutions">
          <p>
            NextGen Scholars Academy delivers skills-first training across five
            Career Pathways; each designed with employer-driven and
            market-responsive curriculum. Our programs align with industry
            standards and prepare scholars for real-world roles in high-demand
            fields.
          </p>
          <p className="text-base">
            To strengthen their employability, scholars also prepare for
            industry-recognized certifications, ensuring they meet the technical
            and professional standards employers value most.
          </p>
        </SectionHeading>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {careerPathways.map((p) => (
            <li key={p.title} className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow="Process" title="Our Career Pathways Partner Process">
          <p>A streamlined 5-step process to connect you with top talent.</p>
        </SectionHeading>
        <ol className="mx-auto max-w-4xl space-y-4">
          {partnerProcess.map((step, i) => (
            <li key={step.title} className="flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:gap-6 sm:p-8">
              <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-brand-800 text-lg font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-900">
                  <step.icon className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-gray-600">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Partnership call to action (form is hosted on Google Forms) */}
      <Section id="partner-form" tone="muted" aria-labelledby="partner-form-heading">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-700">
              Partner Interest Form
            </p>
            <h2 id="partner-form-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Find Untapped Talent
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              NextGen Scholars Academy is ready to meet your company&apos;s
              growing talent needs. Complete our partner interest form to begin
              shaping the future of work.
            </p>
            <ul className="mt-8 space-y-4 text-gray-700">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand-700" aria-hidden="true" />
                <a href={ORG.phoneHref} className="hover:underline">{ORG.phone}</a>
              </li>
              {ORG.emails.map((email) => (
                <li key={email} className="flex items-center gap-3">
                  <Mail className="h-5 w-5 flex-shrink-0 text-brand-700" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="break-all hover:underline">{email}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-800 text-white">
                <Handshake className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-gray-900">Become a Partner</h3>
              <p className="mt-3 leading-relaxed text-gray-600">
                Join other forward-thinking businesses! Complete our partner
                interest form and we&apos;ll kick off the partnership by
                identifying your company&apos;s specific workforce needs.
              </p>
              <ol className="mt-6 space-y-3">
                {partnerProcess.slice(0, 3).map((step, i) => (
                  <li key={step.title} className="flex items-center gap-3 text-gray-700">
                    <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-800">
                      {i + 1}
                    </span>
                    {step.title}
                  </li>
                ))}
              </ol>
              <PartnerButton size="lg" className="mt-8 w-full sm:w-auto">
                Open the Partner Interest Form
              </PartnerButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Partners;
