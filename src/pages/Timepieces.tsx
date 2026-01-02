import { Helmet } from "react-helmet-async";

const Timepieces: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Timepieces | LUXE Fine Jewellery</title>
        <meta
          name="description"
          content="Luxury timepieces where precision meets timeless craftsmanship."
        />
      </Helmet>

      <section className="relative">
        <img
          src="/images/timepieces.jpg"
          alt="Luxury Timepieces"
          className="w-full h-[70vh] object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-5xl md:text-6xl font-serif">
            Timepieces
          </h1>
        </div>
      </section>
    </>
  );
};

export default Timepieces;
