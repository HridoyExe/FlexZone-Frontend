import React, { useState } from 'react';
import useFitnessClasses from '../features/classes/useFetchClasses';
import { useNavigate } from 'react-router-dom';

const FitnessClassAdd = () => {
    const { createClass, loading } = useFitnessClasses();
    const navigate = useNavigate();
    const [message, setMessage] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        capacity: "",
        schedule_time: "",
    });
    const [imageFile, setImageFile] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);

        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('description', formData.description);
            data.append('capacity', formData.capacity);
            data.append('schedule_time', formData.schedule_time);

            if (imageFile) {
                data.append('image', imageFile);
            }

            await createClass(data);
            setMessage({ type: 'success', text: 'Fitness Class added successfully!' });

            setTimeout(() => {
                navigate('/classes');
            }, 2000);

        } catch (error) {
            console.error(error);
            setMessage({ type: 'error', text: 'Failed to add class. Check if all fields are correct.' });
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-24 px-6 md:px-12 relative overflow-hidden">
            {/* Ambient Effects */}
            <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                <header className="mb-16 space-y-4">
                    <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.4em] block">Admin Protocol</span>
                    <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                        Deploy New <span className="text-red-600">Fitness Session</span>
                    </h1>
                    <p className="text-slate-500 max-w-xl font-medium">Initialize a new training grid for the community. Ensure all technical specifications are accurate.</p>
                </header>

                <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 shadow-2xl border border-slate-800 relative overflow-hidden">
                    {message && (
                        <div className={`p-6 rounded-2xl mb-10 text-[10px] font-black uppercase tracking-widest flex items-center transition-all animate-in fade-in slide-in-from-top-4 ${message.type === 'success'
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                            <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-current/10 mr-4">
                                {message.type === 'success' ? '✓' : '⚠️'}
                            </span>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="md:col-span-2 space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1 text-xs">Operation Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="E.G. TITAN STRENGTH & CONDITIONING"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-8 py-5 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all placeholder:text-slate-700 font-black text-lg uppercase tracking-tight"
                                required
                            />
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Grid Capacity</label>
                            <input
                                type="number"
                                name="capacity"
                                value={formData.capacity}
                                onChange={handleChange}
                                placeholder="32 Units"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-8 py-5 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all font-black"
                                required
                            />
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Chronological Marker</label>
                            <input
                                type="datetime-local"
                                name="schedule_time"
                                value={formData.schedule_time}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-8 py-5 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all font-black uppercase"
                                required
                            />
                        </div>

                        <div className="md:col-span-2 space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Mission Briefing</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Detail the training objectives, equipment required, and intensity levels..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-8 py-6 text-slate-300 focus:ring-2 focus:ring-red-600/50 outline-none transition-all h-40 resize-none font-medium leading-relaxed"
                                required
                            ></textarea>
                        </div>

                        <div className="md:col-span-2 space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Tactical Asset Image</label>
                            <div className="relative group">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                    id="class-image"
                                />
                                <label
                                    htmlFor="class-image"
                                    className="w-full bg-slate-950 border-2 border-dashed border-slate-800 rounded-[2rem] px-10 py-16 flex flex-col items-center justify-center cursor-pointer hover:border-red-600/50 hover:bg-red-600/5 transition-all duration-500 group"
                                >
                                    <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-2xl">⚡</div>
                                    <span className="text-[11px] font-black text-slate-400 group-hover:text-white uppercase tracking-widest text-center px-4">
                                        {imageFile ? `ASSET: ${imageFile.name}` : "Upload Representation Grid Component"}
                                    </span>
                                    <p className="text-[8px] text-slate-600 mt-4 uppercase tracking-[0.4em] font-black">Dimensions: 16:9 Aspect Ratio Preferred</p>
                                </label>
                            </div>
                        </div>

                        <div className="md:col-span-2 pt-10">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-red-600 text-white font-black py-6 rounded-2xl hover:bg-red-700 transition-all shadow-2xl shadow-red-900/40 uppercase tracking-[0.3em] text-xs active:scale-95 disabled:bg-slate-800 disabled:text-slate-600 disabled:shadow-none"
                            >
                                {loading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-4"></div>
                                        TRANSMITTING DATA...
                                    </div>
                                ) : "INITIALIZE DEPLOYMENT"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default FitnessClassAdd;
