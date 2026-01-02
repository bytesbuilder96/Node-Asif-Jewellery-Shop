import { useState } from "react";
import ProductCard from "./ProductCard";
import FilterSidebar from "./FilterSidebar";
import SortingDropdown from "./SortingDropdown";

import ring1 from "@/assets/ring-1.jpg";
import ring2 from "@/assets/ring-2.jpg";
import ring3 from "@/assets/ring-3.jpg";
import ring4 from "@/assets/ring-4.jpg";
import ring5 from "@/assets/ring-5.jpg";
import ring6 from "@/assets/ring-6.jpg";
import ring7 from "@/assets/ring-7.jpg";
import ring8 from "@/assets/ring-8.jpg";

const products = [
  {
    id: "1",
    image: ring1,
    title: "Eternal Solitaire Diamond Ring",
    material: "18ct White Gold",
    price: 4850,
    isNew: true,
  },
  {
    id: "2",
    image: ring2,
    title: "Classic Pavé Band",
    material: "18ct Yellow Gold",
    price: 3200,
  },
  {
    id: "3",
    image: ring3,
    title: "Vintage Halo Setting",
    material: "Platinum",
    price: 6500,
    isSold: true,
  },
  {
    id: "4",
    image: ring4,
    title: "Princess Cut Elegance",
    material: "18ct Rose Gold",
    price: 5100,
  },
  {
    id: "5",
    image: ring5,
    title: "Infinity Twisted Band",
    material: "18ct White Gold",
    price: 2800,
    isNew: true,
  },
  {
    id: "6",
    image: ring6,
    title: "Three Stone Anniversary",
    material: "Platinum",
    price: 7200,
  },
  {
    id: "7",
    image: ring7,
    title: "Emerald Cut Signature",
    material: "18ct Yellow Gold",
    price: 8900,
  },
  {
    id: "8",
    image: ring8,
    title: "Cushion Cut Dream",
    material: "18ct White Gold",
    price: 5600,
    isSold: true,
  },
];

const ProductGrid = () => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [sortValue, setSortValue] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (id: string) => {
    setSelectedFilters((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <section id="products" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="font-sans text-xs font-light tracking-luxury uppercase text-muted-foreground mb-3">
            Curated Selection
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground mb-4">
            Our Wedding Ring Collection
          </h2>
          <p className="font-sans text-sm text-muted-foreground max-w-lg mx-auto">
            Each piece is meticulously crafted to celebrate your unique love
            story
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between mb-6 pb-6 border-b border-border">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="font-sans text-xs font-medium tracking-wide uppercase text-foreground"
          >
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
          <SortingDropdown value={sortValue} onChange={setSortValue} />
        </div>

        {/* Mobile Filters */}
        {showFilters && (
          <div className="lg:hidden mb-8 pb-8 border-b border-border animate-fade-in">
            <FilterSidebar
              selectedFilters={selectedFilters}
              onFilterChange={handleFilterChange}
            />
          </div>
        )}

        <div className="flex gap-12 lg:gap-16">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              selectedFilters={selectedFilters}
              onFilterChange={handleFilterChange}
            />
          </div>

          {/* Products */}
          <div className="flex-1">
            {/* Desktop Sort & Count */}
            <div className="hidden lg:flex items-center justify-between mb-8 pb-6 border-b border-border">
              <p className="font-sans text-sm text-muted-foreground">
                Showing{" "}
                <span className="text-foreground font-medium">
                  {products.length}
                </span>{" "}
                products
              </p>
              <SortingDropdown value={sortValue} onChange={setSortValue} />
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  animationDelay={index * 100}
                />
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12 lg:mt-16">
              <button className="inline-flex items-center gap-2 border border-border text-foreground px-8 py-3 text-xs font-sans font-medium tracking-luxury uppercase hover:bg-charcoal hover:text-ivory hover:border-charcoal transition-all duration-500">
                Load More Rings
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
