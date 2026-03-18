import { Star } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";

export default function TestimonialsSection() {
  return (
    <section className="section-space bg-[linear-gradient(180deg,rgba(235,243,255,0.48)_0%,rgba(255,255,255,0.42)_100%)]">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="Customer feedback adapted from the review set you shared, covering service quality, painting work, coordination, pricing, and workshop support."
          eyebrow="Testimonials"
          title="Trust built through timely work, practical updates, and claim support"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {siteContent.testimonials.map((testimonial) => (
            <article
              className="rounded-[2rem] border border-white/80 bg-white/88 p-6 shadow-[0_22px_60px_rgba(8,25,58,0.08)]"
              key={testimonial.name}
            >
              <div className="flex items-center gap-1 text-[var(--color-gold)]">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star className="h-4 w-4 fill-current" key={`${testimonial.name}-${index}`} />
                ))}
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Google review - {testimonial.timeline}
              </p>
              <p className="mt-5 text-sm leading-7 text-slate-600">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-base font-semibold text-slate-950">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {testimonial.location} - {testimonial.service}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
