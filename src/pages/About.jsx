import {
  Target,
  Eye,
  Heart,
  Lightbulb,
  Users,
  Award,
  Building2,
  Handshake,
  Network,
  Star,
  BookOpen,
  GraduationCap,
  Briefcase,
  UserCheck,
} from "lucide-react";
import ApplyButton from "../components/ui/ApplyButton";
import Button from "../components/ui/Button";
import { PageHero, Section, SectionHeading, FeatureCard } from "../components/ui/Section";
import PartnerButton from "../components/ui/PartnerButton";

const coreValues = [
  {
    icon: Award,
    title: "Excellence",
    description:
      "We are committed to delivering high-quality programs and services that empower our scholars to achieve their full potential.",
  },
  {
    icon: Users,
    title: "Inclusivity",
    description:
      "We create equitable opportunities and actively embrace diversity in all its forms, ensuring every scholar feels valued and supported.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We champion forward-thinking, evidence-based approaches to education and workforce development to meet the evolving needs of our scholars.",
  },
  {
    icon: Heart,
    title: "Community",
    description:
      "We foster collaborative networks of support among students, alumni, educators, and partners, nurturing lasting connections beyond the classroom.",
  },
];

const ecosystemComponents = [
  {
    icon: Building2,
    title: "Employer Partnerships: Building Inclusive Workplaces",
    description:
      "We collaborate with employers to implement skills-first hiring practices that recognize potential beyond degrees. This ensures our graduates are job-ready while helping companies access diverse, motivated talent.",
  },
  {
    icon: Network,
    title: "NextGen Connect: Driving Workforce Innovation",
    description:
      "Our platform unites employers, educators, and community partners to share resources, best practices, and collaborative solutions that foster inclusive workforce growth.",
  },
  {
    icon: Handshake,
    title: "Community Partnerships: Expanding Support",
    description:
      "Through partnerships with local organizations, we help provide students with wraparound services like housing, transportation, and childcare, removing barriers that limit access to education and career opportunities.",
  },
  {
    icon: Star,
    title: "Alumni Network: Leading by Example",
    description:
      "Our alumni demonstrate the impact of opportunity in action. With continued mentorship, networking, and leadership development, alumni not only thrive in their careers but also return as mentors and partners to uplift future cohorts.",
  },
];

const approachFeatures = [
  {
    icon: BookOpen,
    title: "Career Pathways Training",
    description:
      "IT Support, System Administration, Cybersecurity, Software & Web Development, and Network Administration",
  },
  { icon: UserCheck, title: "Mentorship & Coaching", description: "Professional development and career readiness preparation" },
  { icon: Award, title: "Industry Certifications", description: "CompTIA, CCNA, Security+ and other in-demand credentials" },
  { icon: Briefcase, title: "Corporate Internships", description: "Meaningful, hands-on experience with real employers" },
  { icon: GraduationCap, title: "Educational Stipends", description: "Financial support to remove barriers to education" },
  { icon: Network, title: "Alumni Network", description: "Ongoing professional support and pathways to give back" },
];

const About = () => {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About NextGen Scholars Academy"
        subtitle="Empowering Dreams. Building Futures."
      >
        <p>
          At NextGen Scholars Academy, we believe talent is everywhere, but
          opportunity is not. Our mission is to bridge that gap by equipping
          young adults with the skills, resources, and mentorship they need to
          thrive in education, launch successful careers, and uplift their
          communities.
        </p>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Who We Are" title="A nonprofit workforce development program">
          <p>
            NextGen Scholars Academy is a nonprofit workforce development
            program dedicated to empowering underserved and underrepresented
            young adults who may not have access to a traditional four-year
            degree. Our one-year program combines intensive technical training
            in high-demand fields with professional development, mentorship,
            educational stipends, and hands-on corporate internships, ensuring
            scholars graduate with the skills, credentials, and confidence
            needed to pursue meaningful and successful careers.
          </p>
        </SectionHeading>
      </Section>

      <Section tone="brand" className="!pt-0 bg-gradient-to-b from-white to-brand-50">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-800 text-white">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Our Mission</h2>
            </div>
            <p className="leading-relaxed text-gray-600">
              NextGen Scholars Academy is dedicated to creating pathways for
              economic mobility by equipping individuals with the skills,
              mentorship, and resources needed to succeed in higher education
              and thrive in the workforce, with a focus on STEM and
              technology-driven careers. Through inclusive educational
              programs, workforce development initiatives, and leadership
              training, we work to break down systemic barriers and provide all
              scholars, regardless of socio-economic or cultural background,
              with the tools and opportunities to succeed. By fostering
              innovation, resilience, and social mobility, we empower the next
              generation of diverse leaders to drive meaningful change in their
              communities and across the global economy.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-800 text-white">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Our Vision</h2>
            </div>
            <p className="leading-relaxed text-gray-600">
              NextGen Scholars Academy envisions a future where all young
              adults, regardless of background, have equitable access to
              quality education and meaningful career opportunities. We are
              committed to preparing motivated students from underserved
              communities for high-demand careers and connecting them with
              employers who value talent, innovation, and resilience.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              By 2030, we aim to empower over 10,000 students to achieve their
              educational and professional goals, fostering generational
              impact, strengthening communities, and contributing to a more
              inclusive and dynamic workforce.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Our Core Values" title="What guides us">
          <p>
            At NextGen Scholars Academy, our core values guide every decision we
            make and define how we serve our students, partners, and
            communities.
          </p>
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((v) => (
            <FeatureCard key={v.title} icon={v.icon} title={v.title} tone="muted">
              {v.description}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Our NextGen Approach" title="Practical, inclusive, and connected to real careers">
          <p>
            At NextGen Scholars Academy, we believe opportunity must be
            practical, inclusive, and connected to real careers. Our holistic
            model integrates career pathways training in IT Support, System
            Administration, Cybersecurity, Software &amp; Web Development, and
            Network Administration with mentorship, coaching, and career
            readiness preparation.
          </p>
          <p className="text-base">
            To remove barriers, we provide educational stipends and connect
            scholars with corporate internships that offer meaningful, hands-on
            experience. We also prepare students for in-demand certifications
            such as CompTIA, CCNA, and Security+, equipping them with
            industry-recognized credentials. Beyond graduation, our alumni
            network ensures ongoing professional support and creates pathways
            for scholars to give back to future generations.
          </p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {approachFeatures.map((f) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title}>
              {f.description}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Ecosystem of Impact" title="Beyond Career Pathways: Our Ecosystem of Impact">
          <p>
            NextGen Scholars Academy is more than a training program. We are
            building a comprehensive ecosystem of solutions that expands
            opportunity, strengthens communities, and connects talent with the
            workforce.
          </p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {ecosystemComponents.map((c) => (
            <FeatureCard key={c.title} icon={c.icon} title={c.title} tone="muted">
              {c.description}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Be part of the next generation</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ApplyButton variant="gold" size="lg">Become a Student</ApplyButton>
            <PartnerButton variant="outline-light" size="lg">Become a Partner</PartnerButton>
            <Button to="/get-involved" variant="outline-light" size="lg">Get Involved</Button>
          </div>
        </div>
      </Section>
    </>
  );
};

export default About;
