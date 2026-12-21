import ButtonLink from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-hero relative overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="container-site relative py-32 text-center">
        <p className="eyebrow justify-center text-electric-300">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">We couldn&apos;t find that page.</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-navy-200">It may have moved as part of our new website. Try one of these instead.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">Go to homepage</ButtonLink>
          <ButtonLink href="/solutions" size="lg" variant="secondary">Explore solutions</ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
