import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <div className="relative w-full h-[75vh]">
        <Image
          src="/restaurant-hero.jpg"
          alt="Restaurant fine dining"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Taste the <span className="text-red-400">Difference</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
            A fine dining experience where every dish tells a story,  
            prepared with passion at <span className="font-semibold">Gourmet Place</span>.
          </p>
        </div>
      </div>

      {/* Info Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-red-600">
          Our Philosophy
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          We believe in combining flavors, traditions, and creativity.  
          Every plate is a masterpiece, crafted from the freshest ingredients  
          to give you a truly memorable dining experience.
        </p>
      </section>
    </main>
  );
};

export default Home;
