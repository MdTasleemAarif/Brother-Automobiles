import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";

export default function FAQSection() {
  return (
    <section className="section-space" id="faq">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="These questions cover the most common customer concerns for a local garage website in Visakhapatnam."
          eyebrow="FAQ"
          title="Quick answers before the customer decides to call"
        />

        <div className="mx-auto mt-10 max-w-4xl space-y-4">
          {siteContent.faq.map((item) => (
            <details
              className="group rounded-[1.75rem] border border-slate-200/80 bg-white/88 px-6 py-5 shadow-[0_18px_44px_rgba(8,25,58,0.06)]"
              key={item.question}
            >
              <summary className="cursor-pointer list-none text-left text-lg font-semibold tracking-[-0.02em] text-slate-950">
                {item.question}
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
