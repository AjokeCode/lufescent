import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const reasons = [
  { title: "Built for resellers", text: "Wholesale prices that leave you a healthy profit margin." },
  { title: "Curated fast-sellers", text: "We stock scents customers actually ask for, so your stock moves." },
  { title: "Guidance included", text: "Not sure what to buy? We help you pick based on your budget and customers." },
  { title: "Reliable delivery", text: "Carefully packaged and sent to you anywhere in Nigeria." },
];

export default function WhyUs() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="Why Lufescent" title="A supplier you can grow with" />
        <div className="grid gap-8 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <div key={r.title} className="flex gap-5">
              <span className="font-serif text-4xl text-gold/60">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-xl font-semibold">{r.title}</h3>
                <p className="mt-1 text-espresso/70">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}