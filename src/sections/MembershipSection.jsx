import React from "react";
import useMemberships from "../features/memberships/useFetchMemberships";
import MembershipCard from "../features/memberships/MembershipCard";

const MembershipSection = () => {
  const { memberships, loading } = useMemberships();

  return (
    <section className="py-24 bg-slate-900 px-6 md:px-20 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-[-10%] w-[40rem] h-[40rem] bg-blue-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[40rem] h-[40rem] bg-red-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-red-500 font-bold tracking-widest uppercase text-sm">Pricing Plans</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-heading uppercase">
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Battlefield</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Transparent pricing with no hidden fees. Start your journey today.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {memberships.length > 0 ? (
              memberships.slice(0, 3).map((plan) => (
                <MembershipCard key={plan.id} plan={{ ...plan, popular: plan.name?.toLowerCase().includes('pro') }} />
              ))
            ) : (
              <div className="col-span-full text-center text-slate-500 font-bold py-10 bg-slate-950/50 rounded-3xl border border-slate-800">
                Please login to explore our exclusive membership plans.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default MembershipSection;
