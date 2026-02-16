import React from "react";
import { Link } from "react-router-dom";

const MembershipCard = ({ plan }) => {
    const {
        id,
        name = "Membership Plan",
        price = "0",
        features = [],
        popular = false,
        description,
        duration_days
    } = plan;

    // Handle features: display description if no specific features list exists
    const featureList = Array.isArray(features) && features.length > 0
        ? features
        : [description || `Access for ${duration_days} days`].filter(Boolean);


    const getSafeImageUrl = (url) => {
        if (!url) return null;
        if (typeof url !== 'string') return null;
        if (url.startsWith('http://res.cloudinary.com')) {
            return url.replace('http://', 'https://');
        }
        return url;
    };

    const imageUrl = getSafeImageUrl(plan.image);

    return (
        <div
            className={`relative rounded-[2rem] overflow-hidden transition-all duration-500 group h-full flex flex-col border
                ${popular
                    ? 'bg-slate-800 text-white shadow-2xl scale-105 z-10 border-red-500/50 shadow-red-600/20'
                    : 'bg-slate-900/90 text-gray-200 shadow-xl hover:-translate-y-2 border-slate-800 backdrop-blur-sm'
                }`}
        >
            {/* Plan Header/Image Area */}
            <div className="h-56 w-full relative overflow-hidden bg-slate-800">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                        <span className="text-5xl opacity-20">🏋️‍♂️</span>
                        <span className="text-[10px] uppercase tracking-[0.3em] font-black text-slate-500 mt-4">FlexZone Premium</span>
                    </div>
                )}
                {/* Visual Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90"></div>

                {/* Popular Badge */}
                {popular && (
                    <div className="absolute top-6 right-6 bg-red-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg animate-pulse">
                        Most Popular
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="p-8 flex flex-col flex-1 relative bg-gradient-to-b from-transparent to-slate-900/50">
                <div className="mb-8">
                    <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2 block">— {duration_days} Days Access</span>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 group-hover:text-red-500 transition-colors">
                        {name}
                    </h3>

                    <div className="flex items-baseline space-x-1">
                        <span className="text-sm font-bold text-slate-400">৳</span>
                        <span className="text-5xl font-black text-white tracking-tighter">{price}</span>
                        <span className="text-xs font-bold text-slate-500 lowercase">/ {duration_days} days</span>
                    </div>
                </div>

                <div className="space-y-4 mb-10 flex-1">
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-4">What's Included</p>
                    {featureList.map((feat, i) => (
                        <div key={i} className="flex items-center text-sm group/item">
                            <div className="w-5 h-5 rounded-full bg-red-600/10 flex items-center justify-center mr-3 group-hover/item:bg-red-600 transition-colors">
                                <svg className="w-3 h-3 text-red-500 group-hover/item:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="text-slate-400 group-hover/item:text-white transition-colors">{feat}</span>
                        </div>
                    ))}
                </div>

                <Link
                    to={`/checkout/${id}`}
                    className={`block w-full py-5 rounded-2xl font-black text-center tracking-[0.1em] transition-all duration-300 transform active:scale-95 uppercase text-xs
                    ${popular
                            ? 'bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30'
                            : 'bg-white text-slate-900 hover:bg-red-600 hover:text-white shadow-xl'
                        }`}
                >
                    Get Started Now
                </Link>
            </div>
        </div>
    );
};

export default MembershipCard;
