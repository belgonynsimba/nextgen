import {
  Award,
  ArrowRight,
  Bus,
  CheckCircle2,
  Gift,
  GraduationCap,
  Handshake,
  Heart,
  Mail,
  MessageSquareHeart,
  Phone,
  Star,
  Users,
} from "lucide-react";
import studentImage from "../assets/images/optimized/student_hero.jpg";
import Contact from "../components/Contact";
import Button from "../components/ui/Button";
import PartnerButton from "../components/ui/PartnerButton";
import { PageHero, Section, SectionHeading, FeatureCard } from "../components/ui/Section";
import { ORG } from "../config/site";

/*
 * Online payments are intentionally not offered. Every call to action leads to
 * the contact form below, with "Donation inquiry" preselected.
 * Do not add tax-deductibility claims without verified documentation.
 */

const SUPPORT_MESSAGE =
  "To support NextGen Scholars Academy, please contact us to discuss contribution options.";

const CONTACT_LINK = "/donate#contact";

// What contributions fund — wording taken from existing site content.
const supportAreas = [
  {
    icon: GraduationCap,
    title: "Tuition-free training",
    text: "NextGen Scholars Academy is a 100% tuition-free program. We believe financial barriers should never stand in the way of a brighter future.",
  },
  {
    icon: Award,
    title: "Certification exam vouchers",
    text: "Students get access to industry-recognized certification exams at no cost, including exams such as CompTIA A+, Network+, and Security+.",
  },
  {
    icon: Users,
    title: "Mentorship & internships",
    text: "Scholars learn from industry professionals and put their training into practice through internships and projects with our corporate partners.",
  },
  {
    icon: Bus,
    title: "Student support services",
    text: "When funding permits, our support services can help with essentials like food and transportation so students can concentrate fully on their future.",
  },
];

const impactExamples = [
  { amount: "$50", impact: "Certification voucher", icon: Award },
  { amount: "$500", impact: "Student support services", icon: Heart },
  { amount: "$1,000", impact: "Full program scholarship", icon: Star },
  { amount: "$5,000", impact: "Complete training program for one student", icon: Gift },
];

const impactChecklist = [
  "100% tuition-free training programs",
  "Industry-recognized certifications",
  "Professional mentorship and support",
  "Career placement assistance",
];

function SupportCallout() {
  return (
    <div className="rounded-2xl border border-gold-200 bg-gold-50 p-6 sm:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-4">
          <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gold-400 text-brand-950">
            <MessageSquareHeart className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-lg font-semibold text-gray-900 sm:text-xl">{SUPPORT_MESSAGE}</p>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-gray-700">
              <a href={ORG.phoneHref} className="inline-flex items-center gap-1.5 hover:underline">
                <Phone className="h-4 w-4 text-brand-700" aria-hidden="true" />
                {ORG.phone}
              </a>
              <a
                href={`mailto:${ORG.email}?subject=${encodeURIComponent("Donation inquiry")}`}
                className="inline-flex items-center gap-1.5 break-all hover:underline"
              >
                <Mail className="h-4 w-4 flex-shrink-0 text-brand-700" aria-hidden="true" />
                {ORG.email}
              </a>
            </p>
          </div>
        </div>
        <Button to={CONTACT_LINK} size="lg" className="flex-shrink-0">
          Contact Us to Support
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

const Donate = () => {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Support NextGen Scholars Academy"
        subtitle="Invest in the Next Generation of Leaders"
        actions={
          <Button to={CONTACT_LINK} variant="gold" size="lg">
            Contact Us to Support
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        }
      >
        <p>
          Your support helps NextGen Scholars Academy provide life-changing
          opportunities for students to succeed in education and careers.
        </p>
      </PageHero>

      <section className="bg-white pt-10 sm:pt-12" aria-label="How to give">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SupportCallout />
        </div>
      </section>

      {/* How contributions help */}
      <Section>
        <SectionHeading eyebrow="Where your support goes" title="How contributions support the academy">
          <p>
            Every donation directly funds tuition-free training, certification
            exam vouchers, mentorship, and internships.
          </p>
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {supportAreas.map((a) => (
            <FeatureCard key={a.title} icon={a.icon} title={a.title} tone="muted">
              {a.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* Image + Opportunity Divide */}
      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-200">
            <img
              src={studentImage}
              alt="Five students reading together at a library table"
              width="1020"
              height="409"
              loading="lazy"
              decoding="async"
              className="aspect-[1020/409] h-auto w-full object-cover"
            />
          </div>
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
        </div>
      </Section>

      {/* Impact examples */}
      <Section>
        <SectionHeading eyebrow="Giving" title="Your Impact">
          <p>See how your donation makes a difference in the lives of our scholars.</p>
        </SectionHeading>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {impactExamples.map((ex) => (
            <li key={ex.amount} className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
              <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                <ex.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="text-3xl font-bold text-brand-800">{ex.amount}</p>
              <p className="mt-1 text-gray-600">{ex.impact}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-lg text-gray-700">
          Every gift, big or small, helps us empower the next generation of
          leaders and create lasting impact in communities.
        </p>
      </Section>

      {/* Other ways to give */}
      <Section tone="brand">
        <SectionHeading eyebrow="More ways to help" title="Other ways to get involved" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl bg-white p-8 shadow-sm">
            <Star className="h-8 w-8 text-gold-500" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">The Opportunity Society</h3>
            <p className="mt-2 flex-1 leading-relaxed text-gray-600">
              A community of visionary donors dedicated to empowering the next
              generation of leaders. We welcome any donor giving $1,000 or more
              annually into this leadership circle.
            </p>
            <Button to="/get-involved#opportunity-society" variant="outline" className="mt-6 self-start">
              View giving levels
            </Button>
          </div>
          <div className="flex flex-col rounded-2xl bg-white p-8 shadow-sm">
            <Handshake className="h-8 w-8 text-brand-700" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">Become a Corporate Partner</h3>
            <p className="mt-2 flex-1 leading-relaxed text-gray-600">
              Partnering with NextGen Scholars Academy gives companies access to
              a diverse, motivated, and skilled pipeline of talent.
            </p>
            <PartnerButton variant="outline" className="mt-6 self-start">
              Become a Partner
            </PartnerButton>
          </div>
        </div>
      </Section>

      <Contact
        defaultSubject="Donation inquiry"
        title="Contact Us to Support"
        intro={SUPPORT_MESSAGE}
      />
    </>
  );
};

export default Donate;
