import { Helmet } from "react-helmet-async";

const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About Us | LUXE Fine Jewellery</title>
        <meta
          name="description"
          content="LUXE Fine Jewellery – a legacy of craftsmanship, elegance, and timeless luxury."
        />
      </Helmet>

      <section className="relative">
        <img
          src="/images/about.jpg"
          alt="About LUXE"
          className="w-full h-[70vh] object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-5xl font-serif">About Us</h1>
        </div>
      </section>
    </>
  );
};

export default About;
