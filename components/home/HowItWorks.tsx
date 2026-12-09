import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const steps = [
  { title: "Message us", text: "Tell us what you want on WhatsApp and where you are." },
  { title: "Get the price list", text: "We send current wholesale prices and minimum quantities." },
  { title: "Pay by transfer", text: "Confirm your order and pay to our official account." },
  { title: "Receive your stock", text: "We pack carefully and dispatch to your location." },
];

export default function HowItWorks() {
  return (
    <section className="bg-espresso py-20 text-cream">
      <Container>
        <SectionHeading eyebrow="How it works" title="Ordering is simple" />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full border border-gold font-serif text-xl text-gold">
                {i + 1}
              </span>
              <h3 className="font-serif text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-cream/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}