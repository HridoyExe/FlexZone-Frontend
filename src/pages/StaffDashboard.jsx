import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useFitnessClasses from '../features/classes/useFetchClasses';
import useFetchClassBookings from '../hooks/useFetchClassBookings';
import useFetchAttendance from '../hooks/useFetchAttendance';
import useAuthContext from '../hooks/useAuthContext';

const StaffDashboard = () => {
    const { user } = useAuthContext();
    const { classes, deleteClass, loading: classLoading } = useFitnessClasses();
    const { bookings, loading: bookingsLoading } = useFetchClassBookings();
    const { markAttendance, attendance } = useFetchAttendance();
    const [activeSection, setActiveSection] = useState('overview');

    // UI feedback
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleMarkAttendance = async (data) => {
        setSuccessMsg('');
        setErrorMsg('');
        try {
            await markAttendance(data);
            setSuccessMsg(`Attendance marked as ${data.status.toUpperCase()}!`);
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            setErrorMsg("Failed to update attendance.");
            setTimeout(() => setErrorMsg(''), 3000);
        }
    };

    const getTodayStatus = (memberId, classId) => {
        const today = new Date().toISOString().split('T')[0];
        const record = attendance.find(a => 
            a.member === memberId && 
            a.fitness_class === classId && 
            a.date === today
        );
        return record ? record.status : null;
    };

    const myClasses = classes.filter(cls => cls.instructor?.id === user?.id);
    const totalBookings = bookings.length;
    const recentBookings = bookings.slice(0, 5);

    const getSafeImageUrl = (url) => {
        if (!url) return null;
        if (typeof url !== 'string') return null;
        if (url.startsWith('http://res.cloudinary.com')) {
            return url.replace('http://', 'https://');
        }
        return url;
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row pt-24">
            {/* Staff Navigator */}
            <aside className="w-full md:w-72 bg-slate-900 border-r border-slate-800 p-8 flex flex-col">
                <div className="mb-12 text-center md:text-left">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-xl font-black shadow-xl shadow-blue-900/20">
                            S
                        </div>
                        <div>
                            <h2 className="text-white font-black uppercase text-sm tracking-tighter">Staff Portal</h2>
                            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Instructor Access</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    {[
                        { id: 'overview', label: 'Overview', icon: '📊' },
                        { id: 'classes', label: 'My Classes', icon: '🏋️' },
                        { id: 'bookings', label: 'Enrollments', icon: '📑' },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all duration-300 ${activeSection === item.id
                                ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/40'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                        >
                            <span className="text-lg">{item.icon}</span>
                            <span className="font-black uppercase text-[11px] tracking-widest">{item.label}</span>
                        </button>
                    ))}

                    <div className="pt-8 mt-8 border-t border-slate-800">
                        <Link to="/" className="w-full flex items-center space-x-3 px-5 py-4 rounded-2xl text-slate-500 hover:bg-slate-800 hover:text-white transition-all">
                            <span>🏠</span>
                            <span className="font-black uppercase text-[11px] tracking-widest">Exit to Site</span>
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tighter leading-none">
                            {activeSection === 'overview' && "Dashboard Overview"}
                            {activeSection === 'classes' && "My Classes"}
                            {activeSection === 'bookings' && "Class Enrollments"}
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium">Manage your fitness classes and track member attendance.</p>
                    </div>

                    {activeSection === 'classes' && (
                        <Link to="/staff/add-class" className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform shadow-xl">
                            Add New Class
                        </Link>
                    )}
                </header>

                {/* Content Sections */}
                <div className="space-y-12 animate-fade-in-up">
                    {/* OVERVIEW SECTION */}
                    {activeSection === 'overview' && (
                        <div className="space-y-12">
                             {/* Status Notifications */}
                             {(successMsg || errorMsg) && (
                                 <div className={`p-4 rounded-2xl mb-8 flex items-center justify-between animate-fade-in-up ${successMsg ? 'bg-green-500/10 border border-green-500/20 text-green-500' : 'bg-red-500/10 border border-red-500/20 text-red-500'}`}>
                                     <span className="text-[10px] font-black uppercase tracking-widest">{successMsg || errorMsg}</span>
                                     <button onClick={() => { setSuccessMsg(''); setErrorMsg(''); }} className="text-xs">✕</button>
                                 </div>
                             )}

                             {/* Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800 group hover:border-blue-600/30 transition-all duration-500">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-500">
                                            🏋️
                                        </div>
                                        <span className="text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest bg-slate-800 text-blue-500">
                                            Active
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">My Classes</h3>
                                        <span className="text-3xl font-black text-white tracking-tighter">{myClasses.length}</span>
                                    </div>
                                </div>

                                <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800 group hover:border-blue-600/30 transition-all duration-500">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-500">
                                            📅
                                        </div>
                                        <span className="text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest bg-slate-800 text-green-500">
                                            Live
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Total Bookings</h3>
                                        <span className="text-3xl font-black text-white tracking-tighter">{totalBookings}</span>
                                    </div>
                                </div>

                                <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800 group hover:border-blue-600/30 transition-all duration-500">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-500">
                                            👥
                                        </div>
                                        <span className="text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest bg-slate-800 text-purple-500">
                                            Syncing
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Active Members</h3>
                                        <span className="text-3xl font-black text-white tracking-tighter">{new Set(bookings.map(b => b.member?.id)).size}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Welcome Card */}
                            <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                                <div className="relative z-10">
                                    <span className="text-blue-500 font-black uppercase text-[10px] tracking-[0.2em] mb-3 block">Staff Station</span>
                                    <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight">
                                        Welcome Back, <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-600">
                                            {user?.first_name || user?.email}
                                        </span>
                                    </h1>
                                    <p className="text-slate-400 mt-4 max-w-md font-medium">Manage your classes, track member attendance, and help members achieve their fitness goals.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CLASSES SECTION */}
                    {activeSection === 'classes' && (
                        <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden">
                            <div className="p-10 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                                <h2 className="text-xl font-black text-white uppercase tracking-tighter">My Class Roster</h2>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{myClasses.length} Classes</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-950 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-800">
                                            <th className="px-10 py-6">Session & Schedule</th>
                                            <th className="px-10 py-6">Capacity</th>
                                            <th className="px-10 py-6 text-right">Management</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800">
                                        {myClasses.map((cls) => (
                                            <tr key={cls.id} className="hover:bg-slate-800/30 transition-colors group">
                                                <td className="px-10 py-8">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center overflow-hidden border border-slate-800 shadow-inner">
                                                            {cls.image ? (
                                                                <img src={getSafeImageUrl(cls.image)} alt="" className="w-full h-full object-cover" />
                                                            ) : (
                                                                "🏋️"
                                                            )}
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-slate-200 uppercase text-sm tracking-tight">{cls.name}</p>
                                                            <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">
                                                                {cls.schedule_time ? new Date(cls.schedule_time).toLocaleString() : 'PENDING'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-8">
                                                    <span className="text-sm font-black text-white">{cls.capacity} <span className="text-[10px] text-slate-600 ml-1 uppercase">Max</span></span>
                                                </td>
                                                <td className="px-10 py-8 text-right">
                                                    <button onClick={() => { if (window.confirm('Delete this class?')) deleteClass(cls.id) }} className="w-10 h-10 bg-slate-950 rounded-xl text-slate-600 hover:text-red-500 hover:border-red-500/30 border border-slate-800 transition-all">🗑️</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* BOOKINGS/ATTENDANCE SECTION */}
                    {activeSection === 'bookings' && (
                        <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden">
                            <div className="p-10 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                                <h2 className="text-xl font-black text-white uppercase tracking-tighter">Member Enrollments</h2>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{bookings.length} Total</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-950 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-800">
                                            <th className="px-10 py-6">Member</th>
                                            <th className="px-10 py-6">Class</th>
                                            <th className="px-10 py-6 text-right">Attendance</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800">
                                        {bookings.map((booking) => (
                                            <tr key={booking.id} className="hover:bg-slate-800/30 transition-colors">
                                                <td className="px-10 py-8">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center font-black text-xs text-blue-500 shadow-inner">
                                                            {booking.member?.email?.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-slate-200 text-sm tracking-tight">{booking.member?.first_name ? `${booking.member.first_name} ${booking.member.last_name || ''}` : booking.member?.email}</p>
                                                            <p className="text-[10px] text-slate-500 font-bold uppercase">ID: #{booking.member?.id}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-8">
                                                    <p className="font-black text-slate-400 text-xs uppercase tracking-widest">{booking.fitness_class?.name}</p>
                                                </td>
                                                <td className="px-10 py-8 text-right">
                                                     <div className="flex justify-end items-center gap-6">
                                                         {/* Current Status Badge */}
                                                         {getTodayStatus(booking.member?.id, booking.fitness_class?.id) && (
                                                             <div className="flex flex-col items-end">
                                                                 <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Today's Status</span>
                                                                 <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${getTodayStatus(booking.member?.id, booking.fitness_class?.id) === 'present' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                                                                     {getTodayStatus(booking.member?.id, booking.fitness_class?.id)}
                                                                 </span>
                                                             </div>
                                                         )}
                                                         
                                                         <div className="flex gap-3">
                                                             <button
                                                                 onClick={() => handleMarkAttendance({ member: booking.member.id, fitness_class: booking.fitness_class.id, status: 'present' })}
                                                                 className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm ${getTodayStatus(booking.member?.id, booking.fitness_class?.id) === 'present' ? 'bg-green-500 text-white' : 'bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500 hover:text-white'}`}
                                                             >
                                                                 Present
                                                             </button>
                                                             <button
                                                                 onClick={() => handleMarkAttendance({ member: booking.member.id, fitness_class: booking.fitness_class.id, status: 'absent' })}
                                                                 className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm ${getTodayStatus(booking.member?.id, booking.fitness_class?.id) === 'absent' ? 'bg-red-500 text-white' : 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white'}`}
                                                             >
                                                                 Absent
                                                             </button>
                                                         </div>
                                                     </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default StaffDashboard;
