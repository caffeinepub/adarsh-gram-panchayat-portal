import { useEffect, useState } from "react";

const heroImages = [
  "/assets/generated/hero-village.dim_1400x600.jpg",
  "/assets/generated/village-farm.dim_800x500.jpg",
  "/assets/generated/panchayat-office.dim_800x500.jpg",
  "/assets/generated/gallery-water-tank.dim_600x400.jpg",
];

export default function HeroSection() {
  const [currentImg, setCurrentImg] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrentImg((prev) => (prev + 1) % heroImages.length);
        setFading(false);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${
          fading ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url('${heroImages[currentImg]}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-saffron/20 border border-saffron/50 backdrop-blur-sm text-saffron font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
          <i className="fas fa-star text-xs" />
          Smart Village Initiative 2024
        </div>

        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
          Empowering Villages Through
          <span className="text-saffron block"> Digital Governance</span>
        </h1>

        <p className="text-white/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Serving the citizens of Adarshwadi with transparency and efficiency
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            data-ocid="hero.services_button"
            onClick={() =>
              document
                .querySelector("#services")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 bg-gov-green hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg text-base"
          >
            <i className="fas fa-hand-pointer" />
            View Services
          </button>
          <button
            type="button"
            data-ocid="hero.complaint_button"
            onClick={() =>
              document
                .querySelector("#complaint")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-gray-800 font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5 text-base"
          >
            <i className="fas fa-exclamation-circle" />
            Register Complaint
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-10">
          {heroImages.map((img, i) => (
            <button
              type="button"
              key={img}
              onClick={() => setCurrentImg(i)}
              aria-label={`Switch to image ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === currentImg ? "bg-saffron w-8" : "bg-white/50 w-2.5"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
