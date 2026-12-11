import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/shop/ProductGrid";

export const metadata: Metadata = {
  title: "Shop Wholesale Perfumes",
  description:
    "Browse Lufescent's wholesale range: Arabian perfumes, perfume oils, body sprays, gift sets and travel sizes.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <section className="py-16">
      <Container>
       <SectionHeading
          eyebrow="Shop"
          title="Our wholesale collection"
          text="Each price shows what it covers, whether per dozen or per piece. Tap 'Order on WhatsApp' on any product to confirm availability and place your order."
/>
        <Suspense fallback={null}>
          <ProductGrid />
        </Suspense>
      </Container>
    </section>
  );
}