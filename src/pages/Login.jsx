import React from 'react';
import { Link } from 'react-router-dom';
import LoginForm from '../features/auth/components/LoginForm';

const LoginPage = () => {
    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-20 px-6 md:px-12 flex flex-col items-center relative overflow-hidden">
            {/* Ambient Effect */}
            <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="w-full max-w-md relative z-10">
                <header className="text-center mb-12">
                    <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.5em] block animate-fade-in mb-4">Command Access</span>
                    <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Welcome <span className="text-red-600">Back</span></h1>
                    <p className="text-slate-500 mt-4 text-sm font-medium">Continue your high-performance fitness journey.</p>
                </header>

                <LoginForm />

                <div className="mt-12 text-center">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        New recruit?{" "}
                        <Link to="/register" className="text-red-500 hover:text-red-400 transition-colors">
                            // Register your profile
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
