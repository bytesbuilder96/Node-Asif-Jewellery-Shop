import heroImage from "@/assets/hero-wedding-rings.jpg";

const HeroBanner = () => {
  return (
    <section className="relative w-full h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Elegant wedding rings on intertwined hands"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-charcoal/20 to-charcoal/40" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="text-center px-4 animate-fade-in-up">
          <p className="text-xs md:text-sm font-sans font-light tracking-luxury uppercase text-ivory/90 mb-4">
            The Art of Forever
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-ivory tracking-wide mb-6">
            ASIF JEWELLERY
          </h2>
          <p className="font-sans text-sm md:text-base font-light text-ivory/80 max-w-md mx-auto leading-relaxed">
            Timeless symbols of eternal love, crafted with exceptional artistry
          </p>
          <div className="mt-8">
            <a
              href="#products"
              className="inline-block border border-ivory/60 text-ivory px-8 py-3 text-xs font-sans font-medium tracking-luxury uppercase hover:bg-ivory hover:text-charcoal transition-all duration-500"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-ivory/0 to-ivory/50" />
    </section>
  );
};

export default HeroBanner;
