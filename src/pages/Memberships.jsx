import React from "react";
import MembershipList from "../features/memberships/MembershipList";
import useMemberships from "../features/memberships/useFetchMemberships";
const MembershipPage = () => {
    const { memberships: plans, loading } = useMemberships();

    if (loading) return (
        <div className="min-h-screen pt-40 text-center font-bold text-xl bg-slate-900 text-white">
            Loading Plans...
        </div>
    );

    return (
        <div className="pt-36 pb-24 bg-slate-950 px-6 md:px-12 min-h-screen relative overflow-hidden">
            {/* Ambient Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-[-10%] w-[40rem] h-[40rem] bg-red-600/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 right-[-10%] w-[40rem] h-[40rem] bg-red-600/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="text-center mb-20 space-y-4">
                    <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.4em] block animate-fade-in">Plan Inventory</span>
                    <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none animate-fade-in-up">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Power</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-medium leading-relaxed">
                        Invest in your physical evolution with flexible tiers designed for absolute performance.
                        Commit to the grind, reap the rewards.
                    </p>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-8 rounded-full"></div>
                </div>

                <MembershipList plans={plans} />
            </div>
        </div>
    );
};

export default MembershipPage;
