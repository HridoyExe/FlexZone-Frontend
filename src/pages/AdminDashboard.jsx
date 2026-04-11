import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useMemberships from '../features/memberships/useFetchMemberships';
import useFitnessClasses from '../features/classes/useFetchClasses';
import useFetchClassBookings from '../hooks/useFetchClassBookings';
import useFetchAttendance from '../hooks/useFetchAttendance';
import useReports from '../hooks/useReports';


const AdminDashboard = () => {
    const { memberships, createMembership, deleteMembership, loading: membershipLoading } = useMemberships();
    const { classes, deleteClass, loading: classLoading } = useFitnessClasses();
    const { bookings, loading: bookingsLoading } = useFetchClassBookings();
    const { markAttendance, attendance } = useFetchAttendance();
    const { reports, loading: reportsLoading, refreshReports } = useReports();

    // Navigation and UX State
    const [activeSection, setActiveSection] = useState('overview');
    
    // UI feedback
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleMarkAttendance = async (data) => {
        setSuccessMsg('');
        setErrorMsg('');
        try {
            await markAttendance(data);
            await refreshReports();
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

    const [imageFile, setImageFile] = useState(null);
    const [message, setMessage] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        duration_days: "",
        description: "",
    });

    const getSafeImageUrl = (url) => {
        if (!url) return null;
        if (typeof url !== 'string') return null;
        if (url.startsWith('http://res.cloudinary.com')) {
            return url.replace('http://', 'https://');
        }
        return url;
    };

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleMembershipSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);

        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('price', formData.price);
            data.append('duration_days', formData.duration_days);
            data.append('description', formData.description);
            if (imageFile) {
                data.append('image', imageFile);
            }

            await createMembership(data);
            setMessage({ type: 'success', text: 'Membership plan added successfully!' });
            setFormData({ name: "", price: "", duration_days: "", description: "" });
            setImageFile(null);
            e.target.reset();
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to add membership. Check console for details.' });
        }
    };

    // Primary Core Metrics
    const metrics = [
        { label: "Active Plans", value: memberships.length, status: "Live", icon: "💳", accent: "text-blue-500" },
        { label: "Booked Classes", value: classes.length, status: "Active", icon: "🏋️", accent: "text-green-500" },
        { label: "Total Enrollments", value: bookings.length, status: "Real-time", icon: "📅", accent: "text-red-500" },
        { label: "Revenue Flux", value: reports.subscriptions?.length || 0, status: "Syncing", icon: "📈", accent: "text-purple-500" },
    ];

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row pt-24">
            {/* Admin Navigator */}
            <aside className="w-full md:w-72 bg-slate-900 border-r border-slate-800 p-8 flex flex-col">
                <div className="mb-12 text-center md:text-left">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-xl font-black shadow-xl shadow-red-900/20">
                            A
                        </div>
                        <div>
                            <h2 className="text-white font-black uppercase text-sm tracking-tighter">Command Center</h2>
                            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Admin Authorization</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    {[
                        { id: 'overview', label: 'Overview', icon: '📊' },
                        { id: 'memberships', label: 'Memberships', icon: '💳' },
                        { id: 'classes', label: 'Classes', icon: '🏋️' },
                        { id: 'bookings', label: 'Enrollment', icon: '📑' },
                        { id: 'reports', label: 'Analytics', icon: '📉' },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all duration-300 ${activeSection === item.id
                                ? 'bg-red-600 text-white shadow-xl shadow-red-900/40'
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

            {/* Viewport Content */}
            <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
                {/* Viewport Title */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tighter">
                            {activeSection === 'overview' && "Dashboard Overview"}
                            {activeSection === 'memberships' && "Plan Inventory"}
                            {activeSection === 'classes' && "Class Roster"}
                            {activeSection === 'bookings' && "Live Enrollments"}
                            {activeSection === 'reports' && "Operational Intel"}
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium">Manage and monitor FlexZone system operations.</p>
                    </div>

                    {activeSection === 'classes' && (
                        <Link to="/admin/add-class" className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform shadow-xl">
                            Deploy New Class
                        </Link>
                    )}
                </header>
                {/* Viewport Dynamic Content */}
                <div className="space-y-12 animate-fade-in-up">
                    {/* SECTION: OVERVIEW */}
                    {activeSection === 'overview' && (
                        <div className="space-y-12 animate-fade-in-up">
                            {/* Status Notifications */}
                            {(successMsg || errorMsg) && (
                                <div className={`p-4 rounded-2xl mb-8 flex items-center justify-between animate-fade-in-up ${successMsg ? 'bg-green-500/10 border border-green-500/20 text-green-500' : 'bg-red-500/10 border border-red-500/20 text-red-500'}`}>
                                    <span className="text-[10px] font-black uppercase tracking-widest">{successMsg || errorMsg}</span>
                                    <button onClick={() => { setSuccessMsg(''); setErrorMsg(''); }} className="text-xs">✕</button>
                                </div>
                            )}

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {metrics.map((metric, i) => (
                                    <div key={i} className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800 group hover:border-red-600/30 transition-all duration-500">
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-500">
                                                {metric.icon}
                                            </div>
                                            <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest bg-slate-800 ${metric.accent}`}>
                                                {metric.status}
                                            </span>
                                        </div>
                                        <div>
                                            <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{metric.label}</h3>
                                            <span className="text-3xl font-black text-white tracking-tighter">{metric.value}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Activity & Quick Tools */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div className="lg:col-span-2 bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800">
                                    <div className="flex items-center justify-between mb-8">
                                        <h2 className="text-xl font-black text-white uppercase tracking-tighter">Recent System Activity</h2>
                                        <div className="h-px flex-1 bg-slate-800 mx-6"></div>
                                    </div>
                                    <div className="space-y-8">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="flex items-center justify-between group">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-xs font-black text-slate-400 group-hover:text-red-500 transition-colors">
                                                        SYS
                                                    </div>
                                                    <div>
                                                        <p className="text-slate-200 text-sm font-bold">New Membership Integration</p>
                                                        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-tight">System synchronization completed successfully</p>
                                                    </div>
                                                </div>
                                                <span className="text-slate-600 text-[10px] font-black uppercase">Just Now</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-red-600 p-10 rounded-[2.5rem] shadow-2xl shadow-red-900/20 flex flex-col justify-between">
                                    <div>
                                        <h2 className="text-white text-2xl font-black uppercase tracking-tighter mb-4">Quick Deploy</h2>
                                        <p className="text-red-100 text-sm opacity-80 mb-8">Quickly add new resources to the system database.</p>
                                    </div>
                                    <div className="space-y-3">
                                        <button onClick={() => setActiveSection('memberships')} className="w-full bg-white text-red-600 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-colors">
                                            New Plan
                                        </button>
                                        <Link to="/admin/add-class" className="block w-full text-center border border-red-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-700 transition-colors">
                                            Add Class
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SECTION: MEMBERSHIPS */}
                    {activeSection === 'memberships' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            <div className="lg:col-span-1">
                                <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800 sticky top-24">
                                    <h2 className="text-xl font-black text-white mb-8 uppercase tracking-tighter">Create Plan</h2>
                                    {message && (
                                        <div className={`p-4 rounded-2xl mb-6 text-[10px] font-black uppercase tracking-widest ${message.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                            {message.text}
                                        </div>
                                    )}
                                    <form onSubmit={handleMembershipSubmit} className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Plan Title</label>
                                            <input type="text" name="name" value={formData.name} onChange={handleFormChange} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-red-600/50 transition-all outline-none" placeholder="e.g. ELITE FORCE" required />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Price (৳)</label>
                                                <input type="number" name="price" value={formData.price} onChange={handleFormChange} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-red-600/50 transition-all outline-none" required />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Days</label>
                                                <input type="number" name="duration_days" value={formData.duration_days} onChange={handleFormChange} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-red-600/50 transition-all outline-none" required />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Description</label>
                                            <textarea name="description" value={formData.description} onChange={handleFormChange} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white font-bold h-32 resize-none focus:ring-2 focus:ring-red-600/50 transition-all outline-none" required></textarea>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Plan Thumbnail</label>
                                            <div className="relative group">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleFileChange}
                                                    className="hidden"
                                                    id="membership-image"
                                                />
                                                <label
                                                    htmlFor="membership-image"
                                                    className="w-full bg-slate-950 border-2 border-dashed border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:border-red-600/50 hover:bg-red-600/5 transition-all duration-300"
                                                >
                                                    <span className="text-xl mb-1 group-hover:scale-110 transition-transform">🖼️</span>
                                                    <p className="text-[9px] font-black text-slate-500 group-hover:text-slate-200 uppercase tracking-tighter text-center">
                                                        {imageFile ? imageFile.name : "Select Plan Image"}
                                                    </p>
                                                </label>
                                            </div>
                                        </div>
                                        <button type="submit" disabled={membershipLoading} className="w-full bg-red-600 text-white font-black py-5 rounded-2xl hover:bg-red-700 transition-all shadow-xl shadow-red-900/20 uppercase tracking-widest text-[10px]">
                                            {membershipLoading ? 'Processing...' : 'Deploy Plan'}
                                        </button>
                                    </form>
                                </div>
                            </div>

                            <div className="lg:col-span-2 bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden">
                                <div className="p-10 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                                    <h2 className="text-xl font-black text-white uppercase tracking-tighter">Inventory Control</h2>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{memberships.length} Active Plans</span>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-slate-950 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-800">
                                                <th className="px-10 py-6">Identity</th>
                                                <th className="px-10 py-6">Value</th>
                                                <th className="px-10 py-6 text-right">Ops</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-800">
                                            {memberships.map((m) => (
                                                <tr key={m.id} className="hover:bg-slate-800/30 transition-colors group">
                                                    <td className="px-10 py-8">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center overflow-hidden border border-slate-800 font-black text-slate-700 shadow-inner">
                                                                {m.image ? (
                                                                    <img src={getSafeImageUrl(m.image)} alt="" className="w-full h-full object-cover" />
                                                                ) : (
                                                                    "P"
                                                                )}
                                                            </div>
                                                            <div>
                                                                <p className="font-black text-slate-200 uppercase text-sm tracking-tight">{m.name}</p>
                                                                <p className="text-[10px] text-slate-500 font-bold uppercase">{m.duration_days} Days Access</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-8">
                                                        <span className="text-sm font-black text-red-500">৳{m.price}</span>
                                                    </td>
                                                    <td className="px-10 py-8 text-right">
                                                        <button onClick={() => { if (window.confirm('Erase this record?')) deleteMembership(m.id) }} className="w-10 h-10 bg-slate-950 rounded-xl text-slate-600 hover:text-red-500 hover:border-red-500/30 border border-slate-800 transition-all">🗑️</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SECTION: CLASSES */}
                    {activeSection === 'classes' && (
                        <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden">
                            <div className="p-10 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                                <h2 className="text-xl font-black text-white uppercase tracking-tighter">Live Session Roster</h2>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{classes.length} Active Classes</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-950 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-800">
                                            <th className="px-10 py-6">Session & Schedule</th>
                                            <th className="px-10 py-6">Instructor</th>
                                            <th className="px-10 py-6">Capacity</th>
                                            <th className="px-10 py-6 text-right">Management</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800">
                                        {classes.map((cls) => (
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
                                                            <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">
                                                                {cls.schedule_time ? new Date(cls.schedule_time).toLocaleString() : 'PENDING'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-8">
                                                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{cls.instructor?.username || "STAFF"}</span>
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

                    {/* SECTION: ENROLLMENTS */}
                    {activeSection === 'bookings' && (
                        <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden">
                            <div className="p-10 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                                <h2 className="text-xl font-black text-white uppercase tracking-tighter">Engagement Tracker</h2>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{bookings.length} Total Enrolled</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-950 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-800">
                                            <th className="px-10 py-6">Member</th>
                                            <th className="px-10 py-6">Target Class</th>
                                            <th className="px-10 py-6 text-right">Attendance Protocol</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800">
                                        {bookings.map((booking) => (
                                            <tr key={booking.id} className="hover:bg-slate-800/30 transition-colors">
                                                <td className="px-10 py-8">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center font-black text-xs text-red-500 shadow-inner">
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
                                                    <p className="text-[10px] text-slate-600 font-bold uppercase mt-1">Instructor: {booking.fitness_class?.instructor?.first_name || booking.fitness_class?.instructor?.email}</p>
                                                </td>
                                                <td className="px-10 py-8 text-right">
                                                    <div className="flex justify-end items-center gap-6">
                                                        {/* Current Status Badge */}
                                                        {getTodayStatus(booking.member?.id, booking.fitness_class?.id) && (
                                                            <div className="flex flex-col items-end">
                                                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Status Protocol</span>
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

                    {/* SECTION: ANALYTICS (REPORTS) */}
                    {activeSection === 'reports' && (
                        <div className="space-y-12">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Subscriptions Insight */}
                                <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800">
                                    <h3 className="text-xl font-black text-white mb-8 uppercase tracking-tighter">Subscription Velocity</h3>
                                    <div className="space-y-4">
                                        {reports.subscriptions?.slice(0, 5).map((sub, i) => (
                                            <div key={i} className="flex justify-between items-center p-6 bg-slate-950 rounded-3xl border border-slate-800 group hover:border-red-600/30 transition-all">
                                                <div>
                                                    <p className="font-black text-slate-200 text-sm tracking-tight uppercase">{sub.user_name}</p>
                                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sub.plan_name}</p>
                                                </div>
                                                <span className={`text-[9px] font-black px-3 py-1 rounded-lg uppercase tracking-widest ${sub.status === 'active' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                                    {sub.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Attendance Insight */}
                                <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800">
                                    <h3 className="text-xl font-black text-white mb-8 uppercase tracking-tighter">Attendance Pulse</h3>
                                    <div className="space-y-4">
                                        {reports.attendance?.slice(0, 5).map((att, i) => (
                                            <div key={i} className="flex justify-between items-center p-6 bg-slate-950 rounded-3xl border border-slate-800 group hover:border-red-600/30 transition-all">
                                                <div>
                                                    <p className="font-black text-slate-200 text-sm tracking-tight uppercase">{att.member_name}</p>
                                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{att.class_name}</p>
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${att.status === 'present' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                                        {att.status}
                                                    </span>
                                                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">{new Date(att.date).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Feedback Insight */}
                            <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800">
                                <h3 className="text-xl font-black text-white mb-10 uppercase tracking-tighter">Member Sentiment Analysis</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {reports.feedback?.slice(0, 6).map((fb, i) => (
                                        <div key={i} className="p-8 bg-slate-950 rounded-[2rem] border border-slate-800 relative group hover:border-red-600/30 transition-all">
                                            <div className="flex gap-1 mb-6">
                                                {[...Array(5)].map((_, s) => (
                                                    <span key={s} className={`text-xs ${s < fb.rating ? 'text-red-500' : 'text-slate-700'}`}>★</span>
                                                ))}
                                            </div>
                                            <p className="text-slate-400 text-xs italic mb-8 leading-relaxed line-clamp-3">"{fb.comment}"</p>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-[10px] font-black text-red-600 border border-slate-800">
                                                    {fb.member_name?.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-[9px] font-black text-slate-200 uppercase tracking-widest">{fb.member_name}</p>
                                                    <p className="text-[8px] font-bold text-slate-600 uppercase mt-0.5">{fb.class_name}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
