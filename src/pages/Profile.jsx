import React, { useState, useEffect } from 'react';
import useAuthContext from '../hooks/useAuthContext';
import AlertSuccess from '../components/AlertSuccess';
import AlertError from '../components/AlertError';

const ProfilePage = () => {
    const { user, updateUserProfile, changePassword, loading: authLoading } = useAuthContext();

    // Profile Update State
    const [profileData, setProfileData] = useState({
        first_name: "",
        last_name: ""
    });

    // Password Update State
    const [passData, setPassData] = useState({
        new_password: "",
        re_new_password: "",
        current_password: ""
    });

    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    // Sync profile data when user loads
    useEffect(() => {
        if (user) {
            setProfileData({
                first_name: user.first_name || "",
                last_name: user.last_name || ""
            });
        }
    }, [user]);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMsg("");
        setErrorMsg("");

        const res = await updateUserProfile(profileData);
        if (res.success) {
            setSuccessMsg(res.message);
        } else {
            setErrorMsg(res.message);
        }
        setLoading(false);
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passData.new_password !== passData.re_new_password) {
            setErrorMsg("New passwords do not match.");
            return;
        }
        setLoading(true);
        setSuccessMsg("");
        setErrorMsg("");

        const res = await changePassword(passData);
        if (res.success) {
            setSuccessMsg(res.message);
            setPassData({ new_password: "", re_new_password: "", current_password: "" });
        } else {
            setErrorMsg(res.message);
        }
        setLoading(false);
    };

    if (authLoading && !user) {
        return (
            <div className="min-h-screen bg-slate-950 pt-40 text-center">
                <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Accessing Profile...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-24 px-4 md:px-8 relative overflow-hidden">
            {/* Ambient Effects */}
            <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Header Profile Station */}
                <div className="bg-slate-900 rounded-[2.5rem] p-10 mb-12 border border-slate-800 shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                        <div className="w-32 h-32 bg-red-600 rounded-3xl flex items-center justify-center text-5xl font-black shadow-2xl shadow-red-900/40 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                            {(user?.first_name || user?.username || "?").charAt(0).toUpperCase()}
                        </div>
                        <div className="text-center md:text-left space-y-2">
                            <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.4em] block">Member Identification</span>
                            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                                {user?.first_name || "MEMBER"} {user?.last_name || ""}
                            </h1>
                            <p className="text-slate-500 font-bold text-sm">{user?.email}</p>
                            <div className="pt-4">
                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-950 border border-slate-800 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:border-red-600/30 transition-colors">
                                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
                                    Operational Account
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {successMsg && <AlertSuccess message={successMsg} onClose={() => setSuccessMsg('')} />}
                {errorMsg && <AlertError message={errorMsg} onClose={() => setErrorMsg('')} />}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8">
                    {/* PROFILE GEAR */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 shadow-2xl">
                        <header className="mb-10 flex items-center gap-4">
                            <div className="h-10 w-1 bg-red-600 rounded-full"></div>
                            <h2 className="text-xl font-black text-white uppercase tracking-tighter">Information Grid</h2>
                        </header>

                        <form onSubmit={handleProfileUpdate} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">First Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 font-bold text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all"
                                        value={profileData.first_name}
                                        onChange={(e) => setProfileData({ ...profileData, first_name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Last Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 font-bold text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all"
                                        value={profileData.last_name}
                                        onChange={(e) => setProfileData({ ...profileData, last_name: e.target.value })}
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-slate-950 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-200 transition-all active:scale-95 disabled:opacity-50 mt-6 shadow-2xl"
                            >
                                {loading ? "TRANSMITTING..." : "SAVE PROFILE DATA"}
                            </button>
                        </form>
                    </div>

                    {/* SECURITY PROTOCOLS */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 flex flex-col shadow-2xl">
                        <header className="mb-10 flex items-center gap-4">
                            <div className="h-10 w-1 bg-white rounded-full"></div>
                            <h2 className="text-xl font-black text-white uppercase tracking-tighter">Access Encryption</h2>
                        </header>

                        <form onSubmit={handlePasswordChange} className="space-y-6 flex-1 flex flex-col">
                            <div className="space-y-6 flex-1">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Current Password</label>
                                    <input
                                        type="password"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 font-bold text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all"
                                        value={passData.current_password}
                                        onChange={(e) => setPassData({ ...passData, current_password: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">New Encryption Key</label>
                                    <input
                                        type="password"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 font-bold text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all"
                                        value={passData.new_password}
                                        onChange={(e) => setPassData({ ...passData, new_password: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Confirm Encryption</label>
                                    <input
                                        type="password"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 font-bold text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all"
                                        value={passData.re_new_password}
                                        onChange={(e) => setPassData({ ...passData, re_new_password: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-red-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-700 transition-all active:scale-95 disabled:opacity-50 mt-8 shadow-2xl shadow-red-900/20"
                            >
                                {loading ? "ENCRYPTING..." : "REWRITE ACCESS CODE"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
