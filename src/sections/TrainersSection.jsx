import React from "react";

import Jhone from "../assets/images/carousel/Trainer.jpg";
import Jane from "../assets/images/carousel/Trainer1.jpg";
import Mike from "../assets/images/carousel/Trainer2.jpg";

const trainers = [
    {
        name: "JOHN DOE",
        specialty: "Bodybuilding",
        image: Jhone,
    },
    {
        name: "JANE SMITH",
        specialty: "Yoga Expert",
        image: Jane,
    },
    {
        name: "MIKE TYSON",
        specialty: "Boxing",
        image: Mike,
    },
];

const TrainersSection = () => {
    return (
        <section id="trainers" className="py-24 bg-slate-950 px-6 md:px-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-red-500 font-bold tracking-widest uppercase text-sm">Expert Guidance</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-heading uppercase">
                        Meet The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Pros</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {trainers.map((trainer, index) => (
                        <div key={index} className="group relative">
                            {/* Image Container with Custom Shape (slight angle) */}
                            <div className="relative h-[28rem] overflow-hidden bg-slate-800 shadow-xl group-hover:shadow-2xl transition-all duration-500 skew-y-1 group-hover:skew-y-0 border border-gray-800 group-hover:border-red-600/50">
                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110"
                                />
                                {/* Overlay on Hover */}
                                <div className="absolute inset-0 bg-red-900/80 opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="transform translate-y-10 group-hover:translate-y-0 transition-transform duration-300 flex gap-4">
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-600 hover:bg-black hover:text-white cursor-pointer transition-colors">
                                            F
                                        </div>
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-600 hover:bg-black hover:text-white cursor-pointer transition-colors">
                                            I
                                        </div>
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-600 hover:bg-black hover:text-white cursor-pointer transition-colors">
                                            T
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="mt-6 text-center">
                                <h3 className="text-2xl font-bold text-white font-heading tracking-wider">{trainer.name}</h3>
                                <p className="text-red-500 font-medium uppercase text-sm tracking-widest mt-1">{trainer.specialty}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrainersSection;
