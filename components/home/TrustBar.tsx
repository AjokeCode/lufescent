import Container from "../ui/Container";

const items = [
  { title: "Bulk Pricing", text: "Reseller-friendly wholesale rates" },
  { title: "Nationwide Delivery", text: "Shipped to every state" },
  { title: "Start Small", text: "Flexible quantities for new resellers" },
  { title: "WhatsApp Support", text: "Quick replies, real people" },
];

export default function TrustBar() {
  return (
    <section aria-label="Why buy from us" className="border-b border-espresso/10 bg-white">
      <Container className="grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
        {items.map((i) => (
          <div key={i.title} className="text-center">
            <p className="font-serif text-lg font-semibold">{i.title}</p>
            <p className="mt-1 text-sm text-espresso/60">{i.text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}