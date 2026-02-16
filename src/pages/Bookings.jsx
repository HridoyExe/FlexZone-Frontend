import React from "react";
import { Link, Navigate } from "react-router-dom";
import useFetchClassBookings from "../hooks/useFetchClassBookings";
import useAuthContext from "../hooks/useAuthContext";
import { canBookClasses, getDashboardRoute } from "../utils/permissions";

const BookingsPage = () => {
    const { user } = useAuthContext();
    const { bookings, loading, deleteBooking } = useFetchClassBookings();

    // Staff cannot book classes, redirect to their dashboard
    if (user && !canBookClasses(user)) {
        return <Navigate to={getDashboardRoute(user)} replace />;
    }

    if (loading) return <div className="min-h-screen pt-40 text-center font-bold text-xl">Loading Bookings...</div>;

    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-24 px-6 md:px-12 relative overflow-hidden">
            {/* Ambient Effects */}
            <div className="absolute top-0 left-0 w-[30rem] h-[30rem] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                    <div>
                        <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.4em] block animate-fade-in">Mission Log</span>
                        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mt-2">Active <span className="text-red-600">Enrollments</span></h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium">Monitor your upcoming training sessions and tactical exercises.</p>
                    </div>
                    <Link to="/classes" className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform shadow-2xl">
                        Deploy New Class
                    </Link>
                </header>

                {bookings.length === 0 ? (
                    <div className="text-center py-24 bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-2xl">
                        <div className="text-6xl mb-6">🛰️</div>
                        <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">No Active Missions</h3>
                        <p className="text-slate-500 mb-10 max-w-sm mx-auto font-medium">Your schedule is currently clear. Ready to push your limits?</p>
                        <Link to="/classes" className="inline-block bg-red-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-xl shadow-red-900/20 active:scale-95">
                            Browse Session Roster
                        </Link>
                    </div>
                ) : (
                    <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-950/50 border-b border-slate-800">
                                        <th className="px-10 py-6 font-black text-[10px] text-slate-500 uppercase tracking-widest">Training Session</th>
                                        <th className="px-10 py-6 font-black text-[10px] text-slate-500 uppercase tracking-widest">Chronology</th>
                                        <th className="px-10 py-6 font-black text-[10px] text-slate-500 uppercase tracking-widest">Tactical Coach</th>
                                        <th className="px-10 py-6 font-black text-[10px] text-slate-500 uppercase tracking-widest">Status</th>
                                        <th className="px-10 py-6 font-black text-[10px] text-slate-500 uppercase tracking-widest">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/50">
                                    {bookings.map((booking) => (
                                        <tr key={booking.id} className="hover:bg-slate-800/40 transition-colors group">
                                            <td className="px-10 py-8">
                                                <p className="font-black text-white uppercase tracking-tight text-lg group-hover:text-red-500 transition-colors">
                                                    {booking.fitness_class?.name || "Fitness Session"}
                                                </p>
                                                <p className="text-[10px] text-slate-600 font-bold uppercase mt-1 tracking-widest">Sector: #{booking.id}</p>
                                            </td>
                                            <td className="px-10 py-8">
                                                <p className="text-white font-black text-sm uppercase tracking-tighter">
                                                    {booking.fitness_class?.schedule_time ? (
                                                        new Date(booking.fitness_class.schedule_time).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
                                                    ) : "TBA"}
                                                </p>
                                                <p className="text-red-500 text-[10px] font-black uppercase mt-1 tracking-widest">
                                                    {booking.fitness_class?.schedule_time ? (
                                                        new Date(booking.fitness_class.schedule_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                                    ) : "TBA"}
                                                </p>
                                            </td>
                                            <td className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                                                {booking.fitness_class?.instructor?.username || "Gym Staff"}
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-950 border border-slate-800 text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-widest">
                                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                                    {booking.status || "Confirmed"}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8">
                                                <button
                                                    onClick={() => deleteBooking(booking.id)}
                                                    className="w-10 h-10 flex items-center justify-center bg-slate-950 border border-slate-800 rounded-xl text-slate-500 hover:text-red-500 hover:border-red-600/30 transition-all active:scale-95 group"
                                                    title="Abort Mission"
                                                >
                                                    ✕
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingsPage;
