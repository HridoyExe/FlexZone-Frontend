import React from "react";

const features = [
  {
    title: "24/7 ACCESS",
    description: "Train on your schedule with round-the-clock facility access.",
    iconPath: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
  },
  {
    title: "CERTIFIED TRAINERS",
    description: "Work with elite professionals to reach your fitness potential faster.",
    iconPath: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
  },
  {
    title: "NUTRITION PLANS",
    description: "Personalized diet guidance to fuel your workouts and recovery.",
    iconPath: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
  },
  {
    title: "PREMIUM EQUIPMENT",
    description: "Train with the latest high-tech machinery and free weights.",
    iconPath: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Decorative Number */}
      <div className="absolute top-0 right-0 text-[12rem] font-bold text-gray-800 opacity-10 select-none pointer-events-none -mr-10 -mt-20 leading-none">
        01
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-red-500 font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-heading uppercase">
              We Push Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Limits</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm md:text-base border-l-4 border-red-600 pl-4 py-1">
            Experience a new level of fitness training with our world-class amenities and expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-slate-900 p-8 rounded-tr-[3rem] rounded-bl-[3rem] border border-gray-800 shadow-lg hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-slate-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-white/10 transition-colors duration-500 shadow-inner">
                  <svg className="w-8 h-8 text-red-500 group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.iconPath} />
                  </svg>
                </div>

                <h3 className="text-xl font-bold text-white mb-4 font-heading group-hover:text-red-400 transition-colors duration-500">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-500">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
