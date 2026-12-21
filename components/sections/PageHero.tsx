import type { ReactNode } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export default function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
  aside,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumbs: { name: string; path: string }[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="bg-hero relative overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="container-site relative pb-20 pt-10 sm:pb-24 sm:pt-14">
        <Breadcrumbs items={breadcrumbs} />
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-12" : ""}>
          <div className={aside ? "lg:col-span-7" : "max-w-3xl"}>
            {eyebrow && (
              <p className="eyebrow mb-5 text-electric-300">
                <span className="h-px w-6 bg-electric-400" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200 sm:text-xl">{intro}</p>}
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
