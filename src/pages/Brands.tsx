import { Helmet } from "react-helmet-async";

const Brands: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Brands | LUXE Fine Jewellery</title>
        <meta
          name="description"
          content="Explore world-renowned luxury jewellery and watch brands curated by LUXE."
        />
      </Helmet>

      <section className="relative">
        <img
          src="/images/brands.jpg"
          alt="Luxury Brands"
          className="w-full h-[70vh] object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-5xl md:text-6xl font-serif">Brands</h1>
        </div>
      </section>
    </>
  );
};

export default Brands;
