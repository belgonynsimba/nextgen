import {
  GraduationCap,
  Users,
  Award,
  Heart,
  Laptop,
  BookOpen,
  Users2,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import studentHeroImage from "../assets/images/optimized/student_hero.jpg";
import ApplyButton from "../components/ui/ApplyButton";
import Button from "../components/ui/Button";
import { Section, SectionHeading, FeatureCard } from "../components/ui/Section";
import { CAREER_PATHWAYS, PROGRAM_PHASES } from "../data/programs";

const offerings = [
  { icon: Users2, title: "Peer Learning", text: "Collaborate with fellow students in a supportive learning environment." },
  { icon: Laptop, title: "Hands-on Training", text: "Get practical experience with real-world projects and tools." },
  { icon: Award, title: "Certifications", text: "Earn industry-recognized certifications to boost your career." },
  { icon: MessageCircle, title: "Mentorship", text: "Get guidance from industry professionals and alumni." },
];

const studentBenefits = [
  {
    icon: GraduationCap,
    title: "Tuition-Free Training",
    description:
      "NextGen Scholars Academy is a 100% tuition-free program. We believe financial barriers should never stand in the way of a brighter future. Our students gain access to world-class training, mentorship, and career support — at no cost.",
  },
  {
    icon: Award,
    title: "Eligible for Technical Certification Exam Vouchers",
    description:
      "To help students launch their careers with confidence, we provide access to industry-recognized certification exams at no cost. This includes vouchers for exams such as CompTIA A+, Network+, Security+, and other certifications aligned with your chosen pathway.",
  },
  {
    icon: Users,
    title: "Alumni Network",
    description:
      "Upon graduation, you'll join our growing alumni community — a lifelong network of peers and professionals committed to helping one another succeed. Alumni have access to continued mentorship, professional development workshops, and networking opportunities.",
  },
  {
    icon: Heart,
    title: "Student Support Services",
    description:
      "We're committed to removing barriers that prevent students from focusing on their education and career. When funding permits, our support services can help with essentials like food and transportation so you can concentrate fully on your future.",
  },
];

const supportItems = [
  { icon: BookOpen, text: "Academic guidance and support" },
  { icon: Heart, text: "Food and transportation assistance" },
  { icon: MessageCircle, text: "Personal counseling and mentorship" },
  { icon: Award, text: "Career development resources" },
];

const Students = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 text-white">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold-300">Students</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Transform Your Future with
              <span className="block text-gold-200">NextGen Scholars Academy</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-blue-100">
              Join a community of learners and professionals committed to your
              success. Get the skills, mentorship, and support you need to
              launch your career in technology.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ApplyButton variant="gold" size="lg">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                Apply Now
              </ApplyButton>
              <Button to="/apply" variant="outline-light" size="lg">
                How to Apply
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20">
            <img
              src={studentHeroImage}
              alt="Five students reading together at a library table"
              width="1020"
              height="409"
              className="aspect-[1020/409] h-auto w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <Section>
        <SectionHeading eyebrow="What We Offer" title="Everything you need to launch your career">
          <p>
            Transform your future with comprehensive, tuition-free training
            designed to launch your career in technology.
          </p>
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((o) => (
            <FeatureCard key={o.title} icon={o.icon} title={o.title} tone="muted">
              {o.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* Student Benefits */}
      <Section tone="muted">
        <SectionHeading eyebrow="Student Benefits" title="Completely free of charge">
          <p>Everything you need to succeed, completely free of charge.</p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {studentBenefits.map((b) => (
            <FeatureCard key={b.title} icon={b.icon} title={b.title}>
              {b.description}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* Career Pathways */}
      <Section id="pathways">
        <SectionHeading eyebrow="Our Career Pathways" title="Five in-demand career pathways">
          <p>
            NextGen Scholars Academy offers training across five in-demand
            career pathways tailored to meet the needs of today&apos;s job
            market and of our corporate partners. Whether you&apos;re interested
            in software, cybersecurity, or IT, we provide the training you need
            to excel.
          </p>
          <p className="text-base">
            Our job training programs are designed to be inclusive and
            supportive, regardless of your background, income, or zip code.
            NextGen Scholars Academy is 100% tuition-free and provides you with
            the tools, resources, and support necessary to succeed in your
            desired career path.
          </p>
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAREER_PATHWAYS.map((p) => (
            <div key={p.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-gray-600">{p.description}</p>
              <div className="mt-6 rounded-lg bg-brand-50 p-4">
                <p className="text-sm font-semibold text-brand-900">Career Opportunities</p>
                <p className="mt-1 text-brand-800">{p.careers}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Program Structure */}
      <Section tone="brand">
        <SectionHeading eyebrow="Program Structure" title="Our Job Training Program Structure">
          <p>
            NextGen Scholars Academy&apos;s structured, three-phase job training
            program can be completed in a year.
          </p>
        </SectionHeading>
        <ol className="space-y-6">
          {PROGRAM_PHASES.map((phase) => (
            <li key={phase.phase} className="grid gap-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-3">
              <div className="rounded-xl bg-brand-800 p-6 text-white">
                <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">{phase.phase}</p>
                <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{phase.title}</h3>
              </div>
              <div className="lg:col-span-2">
                <p className="text-lg leading-relaxed text-gray-600">{phase.description}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {phase.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-brand-700" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Student Services */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Support" title="Student Services Support">
              <p>
                Our Student Services team partners with community organizations
                to help you access food and transportation resources, when
                funding is available and community organizations can provide
                support.
              </p>
              <p>
                You&apos;ll meet our Student Services staff before Orientation
                Day to ensure you have the guidance you need to start your
                program ready for success.
              </p>
            </SectionHeading>
            <p className="-mt-6 flex items-center gap-2 font-semibold text-brand-800">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
              Get personalized support from day one
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center gap-4">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-800">
                <Users2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Student Services Team</h3>
                <p className="text-gray-600">Here to support your journey</p>
              </div>
            </div>
            <ul className="space-y-4">
              {supportItems.map((s) => (
                <li key={s.text} className="flex items-center gap-3 text-gray-700">
                  <s.icon className="h-5 w-5 flex-shrink-0 text-brand-700" aria-hidden="true" />
                  {s.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section tone="dark">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to start your journey?</h2>
          <p className="mt-4 text-lg text-blue-100">
            Whether you&apos;re just starting your career or looking to make a
            change, NextGen Scholars Academy can help you achieve your goals.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ApplyButton variant="gold" size="lg">Become a Student</ApplyButton>
            <Button to="/apply#faq" variant="outline-light" size="lg">
              Read the FAQ
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Students;
