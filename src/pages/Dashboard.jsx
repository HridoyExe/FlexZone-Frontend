import React, { useContext } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import useSubscriptions from '../features/memberships/useSubscriptions';
import useFetchClassBookings from '../hooks/useFetchClassBookings';
import useFetchAttendance from '../hooks/useFetchAttendance';


const MemberDashboard = () => {
    const { user } = useContext(AuthContext);
    const [searchParams] = useSearchParams();
    const paymentStatus = searchParams.get('payment');
    const { subscription, loading: subLoading } = useSubscriptions();
    const { bookings, loading: bookingLoading } = useFetchClassBookings();
    const { attendance, loading: attendanceLoading } = useFetchAttendance();

    // Calculate workouts completed
    const workoutsCompleted = attendance.filter(a => a.status === 'present' || a.status === 'Present').length;

    // Get the first upcoming booking
    const nextClass = bookings.length > 0 ? bookings[0] : null;

    const formatTime = (isoString) => {
        if (!isoString) return "TBA";
        return new Date(isoString).toLocaleString('en-US', {
            weekday: 'short',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Status Notifications */}
                <div className="space-y-4 mb-10">
                    {paymentStatus === 'success' && (
                        <div className="p-5 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-4 animate-fade-in-up">
                            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white text-lg">✓</div>
                            <div>
                                <h3 className="text-green-400 font-black uppercase text-[10px] tracking-widest">Payment Confirmed</h3>
                                <p className="text-slate-300 text-xs">Your membership is now active. Welcome to FlexZone!</p>
                            </div>
                        </div>
                    )}

                    {paymentStatus === 'fail' && (
                        <div className="p-5 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-4 animate-fade-in-up">
                            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white text-lg">!</div>
                            <div>
                                <h3 className="text-red-400 font-black uppercase text-[10px] tracking-widest">Payment Failed</h3>
                                <p className="text-slate-300 text-xs">There was an issue processing your transaction. Please try again.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Welcome & Quick Action */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden flex flex-col justify-center">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="relative z-10">
                            <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.2em] mb-3 block">Member Station</span>
                            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight">
                                Push Your Limits, <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
                                    {user?.first_name || user?.email || 'Warrior'}
                                </span>
                            </h1>
                            <p className="text-slate-400 mt-4 max-w-md font-medium">Your fitness journey continues here. Track your progress, manage sessions, and stay focused.</p>
                        </div>
                    </div>

                    <div className="bg-red-600 rounded-[2.5rem] p-10 flex flex-col justify-between shadow-2xl shadow-red-900/20 group hover:bg-red-700 transition-colors duration-500">
                        <div>
                            <h3 className="text-white font-black uppercase text-xl tracking-tighter mb-2">Book Your Next Session</h3>
                            <p className="text-red-100 text-sm opacity-80">Check out today's available classes and secure your spot.</p>
                        </div>
                        <Link to="/classes" className="inline-flex items-center justify-center bg-white text-red-600 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs mt-8 hover:scale-105 transition-transform duration-300 box-shadow-xl">
                            Find Classes
                        </Link>
                    </div>
                </div>

                {/* Core Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {/* Subscription Insight */}
                    <div className="bg-slate-900 border border-slate-800 rounded-[2rem] p-8 flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-slate-500 font-black uppercase text-[10px] tracking-widest">Active Plan</span>
                            <div className="w-8 h-8 bg-slate-800 rounded-xl flex items-center justify-center">💳</div>
                        </div>

                        {subLoading ? (
                            <div className="animate-pulse space-y-3">
                                <div className="h-8 bg-slate-800 rounded w-2/3"></div>
                                <div className="h-4 bg-slate-800 rounded w-1/2"></div>
                            </div>
                        ) : subscription ? (
                            <div>
                                <h4 className="text-white text-2xl font-black uppercase tracking-tighter mb-1">{subscription.plan_name || subscription.plan?.name}</h4>
                                <div className="flex items-center gap-3 mt-4">
                                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${subscription.status === 'active' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                        {subscription.status}
                                    </span>
                                    <span className="text-slate-500 text-[10px] font-bold uppercase">Expires: {subscription.end_date}</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col justify-between">
                                <p className="text-slate-500 font-bold italic text-sm">No active membership found.</p>
                                <Link to="/memberships" className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-6 hover:underline">Pick a Plan →</Link>
                            </div>
                        )}
                    </div>

                    {/* Next Class Insight */}
                    <div className="bg-slate-900 border border-slate-800 rounded-[2rem] p-8 flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-slate-500 font-black uppercase text-[10px] tracking-widest">Up Next</span>
                            <div className="w-8 h-8 bg-slate-800 rounded-xl flex items-center justify-center">🔥</div>
                        </div>

                        {bookingLoading ? (
                            <div className="animate-pulse space-y-3">
                                <div className="h-8 bg-slate-800 rounded w-2/3"></div>
                                <div className="h-4 bg-slate-800 rounded w-1/2"></div>
                            </div>
                        ) : nextClass ? (
                            <div>
                                <h4 className="text-white text-2xl font-black uppercase tracking-tighter mb-1">
                                    {nextClass.fitness_class?.name}
                                </h4>
                                <p className="text-red-500 font-bold text-sm">{formatTime(nextClass.fitness_class?.schedule_time)}</p>
                                <p className="text-slate-500 text-[10px] font-bold uppercase mt-1">Instructor: {nextClass.fitness_class?.instructor?.first_name || nextClass.fitness_class?.instructor?.email}</p>
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col justify-between">
                                <p className="text-slate-500 font-bold italic text-sm">Your schedule is currently clear.</p>
                                <Link to="/classes" className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-6 hover:underline">Book Session →</Link>
                            </div>
                        )}
                    </div>

                    {/* Attendance Insight */}
                    <div className="bg-slate-900 border border-slate-800 rounded-[2rem] p-8 flex items-center justify-between">
                        <div>
                            <span className="text-slate-500 font-black uppercase text-[10px] tracking-widest block mb-4">Consistency</span>
                            <h4 className="text-white text-4xl font-black uppercase tracking-tighter">{workoutsCompleted}</h4>
                            <p className="text-slate-500 text-[10px] font-bold uppercase mt-1">Workouts Done</p>
                        </div>
                        <div className="w-16 h-16 rounded-full border-2 border-red-500/20 flex items-center justify-center text-xl bg-red-600/5 shadow-inner">
                            🏋️
                        </div>
                    </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-lg font-black text-white uppercase tracking-widest">Quick Actions</h2>
                    <div className="h-[2px] flex-1 bg-slate-900"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: 'My Profile', icon: '👤', path: '/profile' },
                        { label: 'My Bookings', icon: '📅', path: '/bookings' },
                        { label: 'Payments', icon: '💳', path: '/memberships' },
                        { label: 'Site Home', icon: '🏠', path: '/' }
                    ].map((action, idx) => (
                        <Link
                            key={idx}
                            to={action.path}
                            className="bg-slate-900 border border-slate-800 p-8 rounded-[1.5rem] flex flex-col items-center justify-center gap-4 hover:bg-slate-800 hover:border-slate-700 transition-all duration-300 group"
                        >
                            <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{action.icon}</span>
                            <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest group-hover:text-white transition-colors">{action.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MemberDashboard;
