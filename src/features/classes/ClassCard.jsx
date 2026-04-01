import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ClassCard = ({ cls, formatSchedule, onShowReviews, onBook, user }) => {
    const navigate = useNavigate();
    const [isBooking, setIsBooking] = useState(false);
    const [isBooked, setIsBooked] = useState(false);

    const bookedCount = Array.isArray(cls.booked_members) ? cls.booked_members.length : 0;
    const capacity = cls.capacity || 0;
    const isFull = bookedCount >= capacity;

    const handleBook = async () => {
        if (!user) {
            navigate("/login");
            return;
        }
        if (!onBook) return;
        setIsBooking(true);
        try {
            await onBook(cls.id);
            setIsBooked(true);
            alert("Class booked successfully!");
        } catch (err) {
            console.error(err);
            alert("Booking failed. Please try again.");
        } finally {
            setIsBooking(false);
        }
    };

    return (
        <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-800 hover:border-red-600/30 transition-all duration-500 group flex flex-col h-full transform hover:-translate-y-2">
            <div className="h-64 overflow-hidden bg-slate-800 relative">
                {/* Direct img instead of SmartImage */}
                <img
                    src={cls.image}
                    alt={cls.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-6 right-6 bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-black px-4 py-2 rounded-xl uppercase tracking-widest border border-white/10 shadow-xl">
                    {formatSchedule ? formatSchedule(cls.schedule_time) : cls.schedule_time}
                </div>
            </div>

            <div className="p-10 flex-1 flex flex-col">
                <div className="mb-6">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2 group-hover:text-red-500 transition-colors">{cls.name}</h3>
                    <div className="flex items-center gap-3">
                        {cls.average_rating > 0 ? (
                            <div className="flex items-center gap-1 bg-slate-950/40 px-3 py-1 rounded-lg border border-white/5">
                                <span className="text-red-500 text-xs">★</span>
                                <span className="text-white font-black text-xs tracking-tight">{cls.average_rating}</span>
                                <span className="text-slate-600 text-[9px] font-black uppercase ml-1 tracking-widest">/ 5.0</span>
                            </div>
                        ) : (
                            <span className="text-slate-600 text-[9px] font-black uppercase tracking-[0.2em]">New Session</span>
                        )}
                        <span className="text-slate-700 font-bold text-[10px] uppercase">|</span>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Instructor: <span className="text-slate-300 ml-1">{cls.instructor?.username || "Staff"}</span></p>
                    </div>
                </div>

                <p className="text-slate-400 text-sm mb-8 flex-1 leading-relaxed font-medium">
                    {cls.description}
                </p>

                <div className="space-y-6 pt-6 border-t border-slate-800/50">
                    <div className="flex justify-between items-center bg-slate-950/30 p-4 rounded-2xl border border-white/5">
                        <div className="flex flex-col">
                            <span className="text-slate-600 text-[9px] font-black uppercase tracking-widest">Deployment Status</span>
                            <span className={`text-[11px] font-black uppercase tracking-tight mt-0.5 ${isFull ? "text-red-500" : "text-green-500"}`}>
                                {isFull ? "Max Capacity" : `${capacity - bookedCount} Slots Open`}
                            </span>
                        </div>
                        <button
                            onClick={() => onShowReviews && onShowReviews(cls.id)}
                            className="text-white text-[10px] font-black uppercase tracking-widest hover:text-red-500 transition-colors"
                        >
                            Log Intel
                        </button>
                    </div>

                    <button
                        disabled={isFull || isBooking || isBooked}
                        className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl transition-all duration-500 ${isFull || isBooked
                            ? "bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700"
                            : "bg-red-600 text-white hover:bg-red-700 shadow-red-900/40 hover:scale-[1.02] active:scale-95"
                            }`}
                        onClick={handleBook}
                    >
                        {isFull ? "GRID FULL" : isBooking ? "TRANSMITTING..." : isBooked ? "DEPLOYED" : "INITIALIZE BOOKING"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ClassCard;
