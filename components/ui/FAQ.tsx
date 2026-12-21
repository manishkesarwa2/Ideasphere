import Icon from "./Icon";

/** Accessible FAQ using native <details>, no JS required. */
export default function FAQ({ items, tone = "light" }: { items: { q: string; a: string }[]; tone?: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <div className={`divide-y ${light ? "divide-navy-100 border-y border-navy-100" : "divide-white/10 border-y border-white/10"}`}>
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary
            className={`flex cursor-pointer list-none items-start justify-between gap-6 text-left text-lg font-medium [&::-webkit-details-marker]:hidden ${
              light ? "text-navy-900" : "text-white"
            }`}
          >
            <h3 className="font-sans text-lg font-medium">{item.q}</h3>
            <span
              className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition group-open:rotate-45 ${
                light ? "border-navy-200 text-navy-600" : "border-white/20 text-white"
              }`}
            >
              <Icon name="plus" className="h-4 w-4" />
            </span>
          </summary>
          <p className={`mt-3 max-w-3xl leading-relaxed ${light ? "text-navy-500" : "text-navy-200"}`}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
