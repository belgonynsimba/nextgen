import {
  Code,
  Shield,
  Network,
  Monitor,
  Laptop,
  Server,
  Database,
  Users,
  Award,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Handshake,
  GraduationCap,
} from "lucide-react";
import ApplyButton from "../components/ui/ApplyButton";
import Button from "../components/ui/Button";
import { PageHero, Section, SectionHeading } from "../components/ui/Section";
import PartnerButton from "../components/ui/PartnerButton";

const itPathways = [
  {
    icon: Monitor,
    title: "IT Support",
    description: "First line of defense in tech support, troubleshooting hardware and software issues.",
    careers: ["Help Desk Technician", "IT Support Specialist", "Desktop Support"],
  },
  {
    icon: Server,
    title: "System Administration",
    description: "Manage and maintain computer systems, servers, and user accounts.",
    careers: ["System Administrator", "IT Specialist", "Cloud Systems Support"],
  },
  {
    icon: Network,
    title: "Network Administration",
    description: "Design, configure, and secure networks that connect people and systems.",
    careers: ["Network Administrator", "Network Support Specialist", "Network Engineer"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect organizations from digital threats and secure sensitive data.",
    careers: ["Security Analyst", "SOC Analyst", "Cybersecurity Specialist"],
  },
];

const softwarePathways = [
  {
    icon: Code,
    title: "Front-End Development",
    description: "Create interactive, user-friendly websites and applications.",
    careers: ["Front-End Developer", "Web Designer", "UI/UX Developer"],
  },
  {
    icon: Database,
    title: "Back-End Development",
    description: "Build server-side logic and manage databases for applications.",
    careers: ["Back-End Developer", "API Developer", "Database Developer"],
  },
  {
    icon: Laptop,
    title: "Full-Stack Development",
    description: "Master both front-end and back-end development for complete applications.",
    careers: ["Full-Stack Developer", "Software Engineer", "Web Application Developer"],
  },
];

const programBenefits = [
  { icon: Award, title: "Industry Certifications", description: "Earn recognized certifications like CompTIA A+, Network+, Security+" },
  { icon: Users, title: "Professional Mentorship", description: "Learn from industry professionals and build your network" },
  { icon: CheckCircle2, title: "Hands-on Experience", description: "Real-world projects and internship opportunities" },
  { icon: Briefcase, title: "Career Placement", description: "Job placement support and interview preparation" },
];

const supportGrid = [
  { icon: Users, title: "Mentorship", text: "Industry professionals" },
  { icon: Award, title: "Certifications", text: "Industry recognized" },
  { icon: CheckCircle2, title: "Hands-on Labs", text: "Real-world experience" },
  { icon: Briefcase, title: "Job Placement", text: "Career support" },
];

function PathwayCard({ pathway }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
        <pathway.icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="text-xl font-semibold text-gray-900">{pathway.title}</h3>
      <p className="mt-3 leading-relaxed text-gray-600">{pathway.description}</p>
      <div className="mt-5 flex-1">
        <p className="mb-2 text-sm font-semibold text-brand-900">Career Opportunities</p>
        <ul className="space-y-1.5">
          {pathway.careers.map((c) => (
            <li key={c} className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-green-700" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <Button to="/students#pathways" variant="outline" size="sm" className="mt-6 w-full">
        Learn more<span className="sr-only"> about {pathway.title}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}

const Training = () => {
  return (
    <>
      <PageHero
        eyebrow="Career Pathways"
        title="Job Training"
        subtitle="Transform Your Future with Career Pathways from NextGen Scholars Academy"
        actions={
          <>
            <ApplyButton variant="gold" size="lg">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              Become a Student
            </ApplyButton>
            <PartnerButton variant="outline-light" size="lg">
              <Handshake className="h-5 w-5" aria-hidden="true" />
              Become a Partner
            </PartnerButton>
          </>
        }
      >
        <p>
          At NextGen Scholars Academy, you&apos;ll receive immersive job
          training, gain professional experience to build your resume, and grow
          your network to jumpstart your career in IT, cybersecurity, software
          &amp; web development, or network administration. Our four Career
          Pathways combine technical and professional training with access to
          internships and job placement support through our employer and
          industry partners.
        </p>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Infrastructure & Security" title="IT Career Pathways">
          <p>Master the technical skills needed to excel in IT infrastructure and support roles.</p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {itPathways.map((p) => (
            <PathwayCard key={p.title} pathway={p} />
          ))}
        </div>
      </Section>

      <Section tone="brand">
        <SectionHeading eyebrow="Development" title="Software & Web Development">
          <p>Create the digital experiences that power our connected world.</p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-3">
          {softwarePathways.map((p) => (
            <PathwayCard key={p.title} pathway={p} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Why NextGen" title="Why Choose NextGen Scholars Academy?">
          <p>
            Designed for young adults who may face barriers to accessing
            education and job opportunities, you&apos;ll learn in a supportive
            and inclusive environment with experienced staff and mentors.
          </p>
        </SectionHeading>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {programBenefits.map((b) => (
            <div key={b.title} className="text-center">
              <span className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-800">
                <b.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-gray-900">{b.title}</h3>
              <p className="mt-2 text-gray-600">{b.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Support" title="Comprehensive Support">
              <p>
                In addition to virtual and in-person training and internship
                opportunities, you&apos;ll have access to career development
                workshops, resume and interview preparation, and job placement
                support — all aimed at ensuring you are well-prepared to launch
                a successful career.
              </p>
              <p>
                Whether you&apos;re just starting your career or looking to make
                a change, NextGen Scholars Academy can help you achieve your
                goals.
              </p>
            </SectionHeading>
            <div className="-mt-4">
              <ApplyButton>
                Start your journey today
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ApplyButton>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            {supportGrid.map((s) => (
              <div key={s.title} className="text-center">
                <span className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-800">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-gray-900">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
};

export default Training;
