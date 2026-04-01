import React, { useState } from "react";
import FeedbackSection from "../features/classes/ClassFeedback";
import useFetchClasses from "../features/classes/useFetchClasses";
import useFetchClassBookings from "../hooks/useFetchClassBookings";
import ClassList from "../features/classes/ClassList";
import useAuthContext from "../hooks/useAuthContext";

const ClassesPage = () => {
    const { classes, loading } = useFetchClasses();
    const { createBooking } = useFetchClassBookings(false);
    const { user } = useAuthContext();
    const [selectedCallbackId, setSelectedCallbackId] = useState(null);

    if (loading) return (
        <div className="min-h-screen bg-slate-950 pt-40 text-center">
            <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Deploying Sessions...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-24 px-6 md:px-12 relative overflow-hidden">
            {/* Ambient Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 right-[-5%] w-[30rem] h-[30rem] bg-red-600/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 left-[-5%] w-[30rem] h-[30rem] bg-red-600/5 rounded-full blur-[100px]"></div>
            </div>

            {/* Feedback Modal */}
            {selectedCallbackId && (
                <FeedbackSection
                    classId={selectedCallbackId}
                    onClose={() => setSelectedCallbackId(null)}
                />
            )}

            <div className="max-w-7xl mx-auto relative z-10">
                <header className="text-center mb-20 space-y-4">
                    <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.4em] block animate-fade-in">Tactical Training</span>
                    <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none animate-fade-in-up">
                        Session <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Roster</span>
                    </h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-medium leading-relaxed">
                        Join our elite group sessions directed by world-class coaches.
                        Precision training, maximum intensity. Book your station now.
                    </p>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-8 rounded-full"></div>
                </header>

                <ClassList
                    classes={classes}
                    user={user}
                    onShowReviews={setSelectedCallbackId}
                    onBook={createBooking}
                />
            </div>
        </div>
    );
};

export default ClassesPage;
