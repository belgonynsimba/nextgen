import { ChevronDown } from "lucide-react";

/** Accessible FAQ list built on native <details>/<summary>. */
export default function Faq({ items }) {
  return (
    <div className="divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-gray-900 hover:bg-slate-50 sm:px-6 [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              className="h-5 w-5 flex-shrink-0 text-brand-700 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-gray-600 sm:px-6">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
