import { Helmet } from "react-helmet-async";

const Jewellery: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Jewellery | LUXE Fine Jewellery</title>
      </Helmet>

      <section className="relative">
        <img
          src="/images/jewellery.jpg"
          alt="Jewellery"
          className="w-full h-[70vh] object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-5xl font-serif">Jewellery</h1>
        </div>
      </section>
    </>
  );
};

export default Jewellery;
