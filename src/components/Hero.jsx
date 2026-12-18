import { GraduationCap, Handshake, ArrowRight } from "lucide-react";
import crest from "../assets/images/optimized/crest-480.png";
import ApplyButton from "./ui/ApplyButton";
import PartnerButton from "./ui/PartnerButton";

/** Homepage introduction with the three primary calls to action. */
const Hero = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 text-white"
    >
      {/* Subtle decorative glow */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-gold-200">
            <span className="text-star" aria-hidden="true">★</span>
            Empowering Minds, Brightening Futures
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            NextGen Scholars Academy
          </h1>
          <p className="mt-6 text-xl font-medium text-blue-100 sm:text-2xl">
            Empowering Minds, Brightening Futures, and Transforming Lives
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            Dedicated to advancing educational and career opportunities for
            young scholars from underserved and underrepresented communities,
            including refugees and immigrants.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ApplyButton variant="gold" size="lg">
              Apply Now
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ApplyButton>
            <ApplyButton variant="outline-light" size="lg">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              Become a Student
            </ApplyButton>
            <PartnerButton variant="outline-light" size="lg">
              <Handshake className="h-5 w-5" aria-hidden="true" />
              Become a Partner
            </PartnerButton>
          </div>
        </div>

        <div className="hidden justify-center lg:col-span-5 lg:flex">
          <div className="rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-white/20">
            <img
              src={crest}
              alt="NextGen Scholars Academy crest"
              width="480"
              height="353"
              className="h-auto w-full max-w-sm"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
