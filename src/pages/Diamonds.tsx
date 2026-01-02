import { Helmet } from "react-helmet-async";

const Diamonds: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Diamonds & Gemstones | LUXE Fine Jewellery</title>
        <meta
          name="description"
          content="Discover certified diamonds and rare gemstones crafted into timeless luxury jewellery."
        />
      </Helmet>

      <section className="relative">
        <img
          src="/images/diamonds.jpg"
          alt="Diamonds & Gemstones"
          className="w-full h-[70vh] object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-5xl font-serif">
            Diamonds & Gemstones
          </h1>
        </div>
      </section>
    </>
  );
};

export default Diamonds;
