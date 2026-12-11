

import Container from "../ui/Container";
import Button from "../ui/Button";
import HeroHeading from "./HeroHeading";
import HeroImage from "./HeroImage";
import TypedParagraph from "./TypedParagraph";
import { whatsappLink } from "@/lib/whatsapp";
import heroImg from "@/public/images/05_LUFESCENT_Perfume_Bottle_Mockup.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-sand">
      <Container className="grid items-center gap-14 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p
            className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold animate-fade-up"
          >
            Wholesale &amp; Distributor · Osogbo
          </p>

          <HeroHeading />

         <TypedParagraph />

          <div
            className="mt-8 flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: "600ms" }}
          >
            <Button href="/shop">Browse Collection</Button>
            <Button
              href={whatsappLink("Hello Lufescent, I'd like to see your wholesale price list.")}
              variant="outline"
              external
            >
              Get Price List
            </Button>
          </div>
        </div>

        <HeroImage src={heroImg} alt="Lufescent perfume bottle mockup" />
      </Container>
    </section>
  );
}