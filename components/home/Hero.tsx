import Container from "../ui/Container";
import Button from "../ui/Button";
import { whatsappLink } from "@/lib/whatsapp";
import Image from "next/image";
import hero from "@/public/images/Lufescentbrandlogo.jpeg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-sand">
      <Container className="grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Wholesale &amp; Distributor · Osogbo
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">
            Your wholesale connection to beautiful fragrances
          </h1>
          <p className="mt-6 max-w-lg text-lg text-espresso/70">
            Whether you are starting your first perfume business or restocking your store,
            Lufescent supplies quality perfumes, oils and body sprays in bulk, delivered
            across Nigeria.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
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

        <div className="relative mx-auto aspect-square w-full max-w-md rounded-[2rem] bg-cream shadow-xl">
         <Image src={hero} alt="Hero Image" fill className="rounded-[2rem] object-cover" priority />
        </div>
      </Container>
    </section>
  );
}