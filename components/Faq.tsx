import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import JsonLd from "./ui/JsonLd";
import { faqs } from "@/lib/faqs";

export default function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="py-20">
      <JsonLd data={schema} />
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="divide-y divide-espresso/10 rounded-2xl border border-espresso/10 bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                {f.q}
                <span className="ml-4 text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-espresso/70">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}