import React from 'react';
import { Link } from 'react-router-dom';
import RegisterForm from '../features/auth/components/RegisterForm';

const RegisterPage = () => {
    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-20 px-6 md:px-12 flex flex-col items-center relative overflow-hidden">
            {/* Ambient Effect */}
            <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="w-full max-w-md relative z-10">
                <header className="text-center mb-12">
                    <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.5em] block animate-fade-in mb-4">Initial Phase</span>
                    <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">Create Your <br /><span className="text-red-600">Profile</span></h1>
                    <p className="text-slate-500 mt-4 text-sm font-medium">Join the elite ranks of the FlexZone community today.</p>
                </header>

                <RegisterForm />

                <div className="mt-12 text-center">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        Already registered?{" "}
                        <Link to="/login" className="text-red-500 hover:text-red-400 transition-colors">
                            // Execute Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
