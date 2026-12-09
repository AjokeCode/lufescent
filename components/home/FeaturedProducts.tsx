import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import ProductCard from "../shop/ProductCard";
import { products } from "@/lib/products";

export default function FeaturedProducts() {
  return (
    <section className="bg-sand py-20">
      <Container>
        <SectionHeading eyebrow="Bestsellers" title="Popular with our resellers" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/shop" variant="outline">
            View All Products
          </Button>
        </div>
      </Container>
    </section>
  );
}