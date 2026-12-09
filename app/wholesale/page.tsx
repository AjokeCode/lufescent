import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import HowItWorks from "@/components/home/HowItWorks";
import Faq from "@/components/Faq";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Wholesale Perfume Supply in Nigeria",
  description:
    "Buy perfumes in bulk from Lufescent. Wholesale supply for resellers, students, boutiques, salons and perfume stores across Nigeria.",
  alternates: { canonical: "/wholesale" },
};

const audiences = [
  { title: "Students", text: "Start a perfume business with small, affordable stock." },
  { title: "Stay-at-home entrepreneurs", text: "Build income from home with products that sell easily." },
  { title: "Existing perfume sellers", text: "Restock reliably at better margins." },
  { title: "Stores & boutiques", text: "Add a fragrance range or top up your shelves." },
];

export default function WholesalePage() {
  return (
    <>
      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="Wholesale"
            title="Perfume wholesale made simple"
            text="Lufescent is a wholesale and distribution partner for anyone who sells fragrance."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {audiences.map((a) => (
              <div key={a.title} className="rounded-2xl border border-espresso/10 bg-white p-7">
                <h3 className="font-serif text-xl font-semibold">{a.title}</h3>
                <p className="mt-2 text-espresso/70">{a.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button
              href={whatsappLink("Hello Lufescent, I'd like your wholesale price list and minimum order details.")}
              external
            >
              Request Price List
            </Button>
          </div>
        </Container>
      </section>
      <HowItWorks />
      <Faq />
    </>
  );
}