import React from "react";
import Alice from "../assets/images/test/pic1.jpg";
import Mark from "../assets/images/test/pic2.jpg";
import Sara from "../assets/images/test/pic3.jpg";

const testimonials = [
  {
    name: "Alice Johnson",
    role: "Marketing Director",
    feedback:
      "The atmosphere at FlexZone is unmatched. It's not just a gym, it's a lifestyle upgrade.",
    avatar: Alice,
    rating: 5,
  },
  {
    name: "Mark Thompson",
    role: "Pro Athlete",
    feedback:
      "State-of-the-art equipment and knowledgeable staff. Best investment I've made for my career.",
    avatar: Mark,
    rating: 5,
  },
  {
    name: "Sara Lee",
    role: "Yoga Instructor",
    feedback:
      "The community here is so supportive. The holistic approach to fitness is exactly what I needed.",
    avatar: Sara,
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20">
        <div className="text-center mb-16">
          <span className="text-red-500 font-bold tracking-widest uppercase text-sm">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-heading uppercase">
            Voices of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
              Transformation
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-8 shadow-xl shadow-slate-900/50 hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-300 relative group border border-slate-700 hover:-translate-y-2 backdrop-blur-sm"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-6xl text-red-500/10 font-serif opacity-50 group-hover:opacity-100 transition-opacity leading-none">
                "
              </div>

              <div className="flex items-center mb-6 relative z-10">
                <div className="w-14 h-14 mr-4 rounded-full p-0.5 bg-gradient-to-tr from-red-500 to-blue-500">
                  <img
                    src={testi.avatar}
                    alt={testi.name}
                    className="w-full h-full rounded-full object-cover border-2 border-slate-800"
                  />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight font-heading uppercase">
                    {testi.name}
                  </h3>
                  <p className="text-red-500 text-xs font-bold tracking-wider">
                    {testi.role}
                  </p>
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex text-yellow-500 mb-6 relative z-10 text-sm">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < testi.rating ? "★" : "☆"}</span>
                ))}
              </div>

              {/* Feedback */}
              <p className="text-gray-400 italic relative z-10 leading-relaxed font-light">
                "{testi.feedback}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
