import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/home/CtaBanner";
import logo from "@/public/images/Lufescentbrandlogo.jpeg"; 

export const metadata: Metadata = {
  title: "About Lufescent",
  description:
    "Lufescent is a wholesale perfume brand based in Osogbo, Osun State, connecting resellers and businesses to beautiful fragrances.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="py-16">
        <Container className="max-w-3xl">
          <Image src={logo} alt="Lufescent logo" width={96} height={96} className="mx-auto mb-8 rounded-full" />
          <SectionHeading eyebrow="About us" title="Your wholesale connection to beautiful fragrances" />
          <div className="space-y-5 text-lg leading-relaxed text-espresso/75">
            <p>
              Lufescent is a wholesale perfume brand based in Osogbo, Osun State. We exist to make it
              easy for anyone to start, run or grow a fragrance business.
            </p>
            <p>
              We work with students taking their first step into business, stay-at-home entrepreneurs,
              established perfume sellers and stores. Our goal is simple: dependable stock, fair wholesale
              pricing and a supplier who answers your messages.
            </p>
            <p>
              Our name comes from the idea of fragrance that brings life: beauty, trust and
              reliability in every bottle we supply.
            </p>
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}