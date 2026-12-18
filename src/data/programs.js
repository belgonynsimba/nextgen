import { Monitor, Server, Shield, Code, Network } from "lucide-react";

/**
 * Program content shared across pages.
 * Text is taken verbatim from the existing site content.
 */

export const CAREER_PATHWAYS = [
  {
    icon: Monitor,
    title: "Help Desk (IT Support)",
    description:
      "Learn to be the first line of defense in tech support. This pathway prepares you to troubleshoot hardware and software issues, provide customer support, and maintain essential IT systems.",
    careers: "Help Desk Technician or IT Support Specialist",
  },
  {
    icon: Server,
    title: "System Administration",
    description:
      "Gain the skills to manage and maintain computer systems, servers, and user accounts. You'll learn how to install, configure, and secure enterprise systems that keep organizations running smoothly.",
    careers: "System Administrator or IT Specialist",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Protect organizations from digital threats. This pathway trains you in network defense, threat detection, and incident response. You'll gain the knowledge needed to help safeguard sensitive data and systems.",
    careers: "Security Analyst or SOC Analyst",
  },
  {
    icon: Code,
    title: "Software & Web Development",
    description:
      "Bring ideas to life through code. This pathway teaches programming, web design, and application development so you can create software solutions and websites.",
    careers:
      "Junior Web Developers, Software Engineers, or Application Support Specialists",
  },
  {
    icon: Network,
    title: "Network Administration",
    description:
      "Learn to design, configure, and secure networks that connect people and systems. This pathway covers routers, switches, and cloud-based networking solutions.",
    careers: "Network Administrator or Network Support Technician",
  },
];

export const PROGRAM_PHASES = [
  {
    phase: "Phase 1",
    title: "Technical Training & Skill Development",
    description:
      "The journey begins with a combination of virtual and in-person instruction, where you'll gain technical expertise in your chosen career track and develop essential professional and personal skills such as communication, teamwork, and leadership.",
    features: [
      "Virtual & in-person instruction",
      "Hands-on projects",
      "Professional skills development",
      "Real-world simulations",
    ],
  },
  {
    phase: "Phase 2",
    title: "Professional Internship",
    description:
      "You'll participate in a high-quality internship with one of our partner companies. This practical experience allows you to apply your training in a professional environment, build your network, and gain invaluable insights into your chosen field.",
    features: [
      "Corporate partner internships",
      "Professional networking",
      "Real-world experience",
      "Industry insights",
    ],
  },
  {
    phase: "Phase 3",
    title: "Career Launch Support",
    description:
      "Our dedicated career services team will support you with resume building, interview coaching, and job placement assistance. Graduates leave the program equipped with the skills, confidence, and connections needed to secure meaningful employment.",
    features: [
      "Resume building",
      "Interview coaching",
      "Job placement assistance",
      "Alumni network access",
    ],
  },
];

/**
 * FAQ answers use only facts already published on the site.
 * Add eligibility, schedule and deadline questions once those details are confirmed.
 */
export const STUDENT_FAQS = [
  {
    q: "How much does the program cost?",
    a: "Nothing. NextGen Scholars Academy is a 100% tuition-free program. We believe financial barriers should never stand in the way of a brighter future.",
  },
  {
    q: "Who is the program for?",
    a: "Our programs are designed for young adults from underserved and underrepresented communities — including refugees and immigrants — who may face barriers to accessing education and job opportunities, or who may not have access to a traditional four-year degree. Our job training programs are designed to be inclusive and supportive, regardless of your background, income, or zip code.",
  },
  {
    q: "How long does the program take?",
    a: "Our structured, three-phase job training program can be completed in a year: technical training and skill development, a professional internship, and career launch support.",
  },
  {
    q: "Which career pathways can I choose from?",
    a: "Five in-demand pathways: Help Desk (IT Support), System Administration, Cybersecurity, Software & Web Development, and Network Administration.",
  },
  {
    q: "Is training online or in person?",
    a: "Training is delivered through a combination of virtual learning, in-person sessions, and hands-on projects.",
  },
  {
    q: "Will I earn certifications?",
    a: "Students are eligible for technical certification exam vouchers at no cost, including exams such as CompTIA A+, Network+, Security+, and other certifications aligned with your chosen pathway.",
  },
  {
    q: "What support is available beyond training?",
    a: "Our Student Services team partners with community organizations to help you access food and transportation resources, when funding is available and community organizations can provide support. You'll meet our Student Services staff before Orientation Day.",
  },
  {
    q: "What happens after I graduate?",
    a: "Graduates receive resume building, interview coaching, and job placement assistance, and join our alumni community with continued mentorship, professional development workshops, and networking opportunities.",
  },
];
