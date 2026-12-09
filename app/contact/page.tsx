import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Lufescent in Osogbo, Osun State for wholesale perfume prices, orders and enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeading eyebrow="Contact" title="Let's talk fragrance" text="We reply quickly on WhatsApp." />
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-semibold">Location</h3>
              <p className="text-espresso/70">{siteConfig.location}</p>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold">Phone / WhatsApp</h3>
              <a href={`tel:${siteConfig.phoneTel}`} className="text-espresso/70 hover:text-gold">
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold">Email</h3>
              <a href={`mailto:${siteConfig.email}`} className="text-espresso/70 hover:text-gold">
                {siteConfig.email}
              </a>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold">Social</h3>
              <p className="space-x-4 text-espresso/70">
                <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram</a>
                <a href={siteConfig.socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-gold">TikTok</a>
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-espresso/10 bg-white p-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}