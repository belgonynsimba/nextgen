const tones = {
  white: "bg-white",
  muted: "bg-slate-50",
  brand: "bg-brand-50",
  dark: "bg-brand-950 text-white",
};

export function Section({ id, tone = "white", className = "", children, ...props }) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${tones[tone]} ${
        id ? "scroll-mt-24" : ""
      } ${className}`}
      {...props}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  id,
  align = "center",
  light = false,
}) {
  const alignCls =
    align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`mb-12 max-w-3xl ${alignCls}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-wider ${
            light ? "text-gold-300" : "text-brand-700"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      {children && (
        <div
          className={`mt-4 space-y-4 text-lg leading-relaxed ${
            light ? "text-blue-100" : "text-gray-600"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/** Consistent hero banner for inner pages. */
export function PageHero({ eyebrow, title, subtitle, children, actions }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 text-white">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold-300">
              {eyebrow}
            </p>
          )}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-xl font-medium text-blue-100 sm:text-2xl">
              {subtitle}
            </p>
          )}
          {children && (
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-blue-100">
              {children}
            </div>
          )}
          {actions && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Shared card used for feature/benefit grids. */
export function FeatureCard({ icon: Icon, title, children, tone = "white" }) {
  const bg =
    tone === "white"
      ? "bg-white border border-gray-200"
      : "bg-slate-50 border border-slate-200";
  return (
    <div className={`flex h-full flex-col rounded-2xl p-6 sm:p-8 shadow-sm ${bg}`}>
      {Icon && (
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <div className="mt-3 flex-1 leading-relaxed text-gray-600">{children}</div>
    </div>
  );
}
