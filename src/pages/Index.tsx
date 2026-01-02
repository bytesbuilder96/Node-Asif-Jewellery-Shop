import { Helmet } from "react-helmet-async";
import HeroBanner from "@/components/HeroBanner";
import ProductGrid from "@/components/ProductGrid";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Asif Jewellery | LUXE Fine Jewellery</title>
        <meta
          name="description"
          content="Discover our exquisite collection of handcrafted wedding rings. Timeless designs in platinum, white gold, yellow gold & rose gold. Free shipping on orders over $3,000."
        />
        <meta
          name="keywords"
          content="wedding rings, engagement rings, diamond rings, fine jewellery, luxury rings, platinum rings, gold rings"
        />
        <link rel="canonical" href="https://luxe-jewellery.com/wedding-rings" />
      </Helmet>

      <main className="flex-1">
        <HeroBanner />
        <ProductGrid />
      </main>
    </>
  );
};

export default Index;
