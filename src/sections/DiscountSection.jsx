import React from "react";
import DiscountTimer from "./DiscountTimer";

const DiscountSection = () => {
    // Premium Gym Background (Dark & Energetic)
    const bgImg = "https://images.unsplash.com/photo-1540497077202-7c82c5c907fa?q=80&w=1470&auto=format&fit=crop";
    // Floating Product/Model Image (PNG style if possible, or clean cut)
    // Using a gym bag/gear image as a placeholder for "All Items"
    const bannerImg = "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop";

    return (
        <section className="relative w-full py-24 overflow-hidden">
            {/* Background with Parallax-like feel */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-fixed z-0 transform scale-105"
                style={{ backgroundImage: `url(${bgImg})` }}
            >
                {/* Dark Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40"></div>
            </div>

            <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center justify-between gap-12">

                {/* Text Content (Left) */}
                <div className="w-full md:w-1/2 text-center md:text-left text-white space-y-6">
                    <div className="inline-block px-4 py-1 border border-primary/50 rounded-full bg-primary/10 backdrop-blur-sm mb-2 animate-pulse">
                        <span className="text-primary font-bold tracking-wider uppercase text-sm">Limited Time Offer</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold font-heading uppercase leading-tight drop-shadow-xl">
                        Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-400">30% Off</span> <br />
                        On All Gear
                    </h2>

                    <p className="text-gray-300 text-lg md:text-xl max-w-lg mx-auto md:mx-0 font-light">
                        Upgrade your workout wardrobe with premium apparel and equipment. Don't miss out on our biggest seasonal sale.
                    </p>

                    <DiscountTimer />

                    <button className="group relative px-8 py-4 bg-primary text-white font-bold rounded-full overflow-hidden shadow-[0_0_20px_rgba(234,46,73,0.5)] hover:shadow-[0_0_30px_rgba(234,46,73,0.8)] transition-all duration-300 transform hover:-translate-y-1">
                        <span className="relative z-10 flex items-center gap-2 uppercase tracking-wider">
                            Shop Now
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
                    </button>
                </div>

                {/* Image Content (Right) */}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end relative group">
                    {/* Decorative Glow behind image */}
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full transform scale-75 group-hover:scale-90 transition-transform duration-700"></div>

                    <div className="relative z-10 transform transition-transform duration-500 hover:scale-105 hover:rotate-1">
                        <img
                            src={bannerImg}
                            alt="Gym Collection"
                            className="w-full max-w-lg object-cover rounded-2xl shadow-2xl border-4 border-white/10 rotate-2 hover:rotate-0 transition-all duration-500"
                            style={{ maxHeight: '500px' }}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default DiscountSection;
