import Container from "../ui/Container";
import Button from "../ui/Button";
import { whatsappLink } from "@/lib/whatsapp";

export default function CtaBanner() {
  return (
    <section className="py-20">
      <Container>
        <div className="rounded-3xl bg-sand px-6 py-14 text-center sm:px-12">
          <h2 className="font-serif text-3xl font-semibold text-balance sm:text-4xl">
            Ready to stock beautiful fragrances?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-espresso/70">
            Message us today for our latest wholesale price list and minimum order details.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              href={whatsappLink("Hello Lufescent, I'd like to place a wholesale order.")}
              external
            >
              Order on WhatsApp
            </Button>
            <Button href="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}