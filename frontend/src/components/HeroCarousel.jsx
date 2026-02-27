import { useState, useEffect } from 'react';

const images = [
  'https://images.unsplash.com/photo-1719423536683-a62b9c1dad36?w=1920&q=80',
  'https://images.unsplash.com/photo-1691147766983-a94cd905d624?w=1920&q=80',
  'https://images.unsplash.com/photo-1643449416258-5c8e7ec598b1?w=1920&q=80',
  'https://images.unsplash.com/photo-1719599728307-13f1dfcfe9fd?w=1920&q=80'
];

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden" data-testid="hero-carousel">
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/60" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4 sm:px-6">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-center mb-4 sm:mb-6 drop-shadow-2xl">
          Discover the Heaven on Earth
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-center max-w-2xl mb-6 sm:mb-8 drop-shadow-lg font-light px-4">
          Experience the breathtaking beauty of Kashmir with our curated tours from Bangalore
        </p>
        <button
          onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-2xl"
          data-testid="hero-explore-button"
        >
          Explore Packages
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
            data-testid={`carousel-indicator-${idx}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
