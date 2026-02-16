import React from "react";
// Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Swiper modules
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Link } from "react-router-dom";

// Use Unsplash images for high quality
const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    title: "FORGE YOUR LEGACY",
    subtitle: "Join the elite community where limits are broken daily.",
    cta: "Join Now",
    link: "/register"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    title: "MASTER YOUR CRAFT",
    subtitle: "World-class trainers dedicated to your absolute performance.",
    cta: "View Trainers",
    link: "/#trainers" // Section anchor
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    title: "FIND YOUR BALANCE",
    subtitle: "Yoga and mindfulness sessions to restore your power.",
    cta: "Explore Classes",
    link: "/classes"
  }
];

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen bg-black text-white overflow-hidden">
      <Swiper
        spaceBetween={0}
        effect={'fade'}
        speed={800} // Faster transition
        autoplay={{
          delay: 3000, // Faster slide change (3s)
          disableOnInteraction: false,
        }}
        navigation={false} // Minimalist look
        pagination={{
          clickable: true,
          renderBullet: function (index, className) {
            return '<span class="' + className + ' bg-red-600"></span>';
          },
        }}
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        className="w-full h-full hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              {/* Background with Zoom Effect */}
              <div className="absolute inset-0 bg-cover bg-center animate-zoom-slow" style={{ backgroundImage: `url(${slide.image})` }}></div>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center px-6 md:px-20 z-10">
                <div className="max-w-4xl space-y-8 animate-fade-in-up">
                  <div className="inline-block px-4 py-1 border border-red-500/50 rounded-full bg-red-500/10 backdrop-blur-sm mb-4">
                    <span className="text-red-500 font-bold tracking-widest uppercase text-xs">Premium Fitness Center</span>
                  </div>
                  <h1 className="text-5xl md:text-8xl font-black font-heading tracking-tight leading-none text-white drop-shadow-2xl">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i} className={i === 1 ? "text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 block" : "block"}>{word} </span>
                    ))}
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-300 max-w-2xl font-light leading-relaxed border-l-4 border-red-600 pl-6">
                    {slide.subtitle}
                  </p>

                  <div className="pt-8 flex flex-col sm:flex-row gap-6">
                    <Link to={slide.link} className="group relative px-8 py-4 bg-red-600 text-white font-bold text-lg rounded-none overflow-hidden transition-all duration-300 hover:bg-red-700 w-fit skew-x-[-10deg] hover:skew-x-0">
                      <span className="block skew-x-[10deg] group-hover:skew-x-0 transition-transform">{slide.cta}</span>
                    </Link>
                    <button className="group relative px-8 py-4 border border-white text-white font-bold text-lg rounded-none overflow-hidden transition-all duration-300 hover:bg-white hover:text-black w-fit skew-x-[-10deg] hover:skew-x-0">
                      <span className="block skew-x-[10deg] group-hover:skew-x-0 transition-transform">Learn More</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CSS for custom animations/styles */}
      <style>{`
        @keyframes zoom-slow {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
        }
        .animate-zoom-slow {
            animation: zoom-slow 10s linear infinite alternate; /* Faster zoom (10s) */
        }
        .hero-swiper .swiper-pagination-bullet {
            width: 12px;
            height: 12px;
            background: rgba(255,255,255,0.3);
            opacity: 1;
            transition: all 0.3s;
        }
        .hero-swiper .swiper-pagination-bullet-active {
            background: #dc2626; /* Red-600 */
            width: 30px;
            border-radius: 6px;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
