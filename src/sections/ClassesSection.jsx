import React from "react";
import { Link } from "react-router-dom";
import useFitnessClasses from "../features/classes/useFetchClasses";
import ClassCard from "../features/classes/ClassCard";
import useAuthContext from "../hooks/useAuthContext";

const ClassesSection = () => {
  const { classes, loading } = useFitnessClasses();
  const { user } = useAuthContext();

  const formatSchedule = (isoString) => {
    if (!isoString) return "Flexible Schedule";
    const date = new Date(isoString);
    return date.toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <section className="py-24 bg-slate-900 px-6 md:px-20 relative overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-800 pb-8">
          <div>
            <span className="text-red-500 font-bold tracking-widest uppercase text-sm block mb-2">Push Your Limits</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-heading uppercase">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Classes</span>
            </h2>
          </div>
          <Link to="/classes" className="text-white hover:text-red-500 transition-colors font-bold uppercase tracking-wider text-sm mt-4 md:mt-0 flex items-center gap-2 group">
            View Full Schedule
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {classes.length > 0 ? (
              classes.slice(0, 4).map((cls) => (
                <ClassCard
                  key={cls.id}
                  cls={cls}
                  formatSchedule={formatSchedule}
                  user={user}
                />
              ))
            ) : (
              <div className="col-span-full text-center text-slate-500 font-bold py-10 bg-slate-950/50 rounded-3xl border border-slate-800">
                No featured classes available at the moment.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ClassesSection;
