import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useMemberships from '../features/memberships/useFetchMemberships';
import usePayments from '../features/payments/usePayments';
import useAuthContext from '../hooks/useAuthContext';

const Checkout = () => {
    const { planId } = useParams();
    const navigate = useNavigate();
    const { getMembership } = useMemberships();
    const { initiateMembershipPayment, loading: paymentLoading, error: paymentError } = usePayments();
    const { user } = useAuthContext();

    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        cus_name: '',
        cus_email: '',
        cus_phone: '',
        cus_address: ''
    });

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const data = await getMembership(planId);
                setPlan(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to load membership details.');
                setLoading(false);
            }
        };
        fetchPlan();
    }, [planId]);

    // Pre-fill user data when user or plan changes
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                cus_name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || '',
                cus_email: user.email || ''
            }));
        }
    }, [user]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePayment = async (e) => {
        e.preventDefault();

        if (!formData.cus_name || !formData.cus_email || !formData.cus_phone || !formData.cus_address) {
            alert("Please fill in all the information fields.");
            return;
        }

        await initiateMembershipPayment(planId, formData);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
            </div>
        );
    }

    if (error || !plan) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
                <div className="text-6xl mb-6">❌</div>
                <h2 className="text-2xl font-black text-white uppercase mb-4">{error || 'Plan not found'}</h2>
                <button
                    onClick={() => navigate('/memberships')}
                    className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-red-700 transition"
                >
                    Back to Plans
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 pt-36 pb-20 px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Left: Summary */}
                    <div className="space-y-8 lg:col-span-1">
                        <div>
                            <span className="text-red-500 font-black uppercase tracking-[0.3em] text-[10px]">— Checkout</span>
                            <h1 className="text-4xl font-black text-white uppercase tracking-tighter mt-4 leading-none">
                                Review Your <br /> <span className="text-red-600">Selection</span>
                            </h1>
                        </div>

                        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl">
                            <div className="flex items-center mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-3xl mr-4 border border-slate-700 overflow-hidden">
                                    {plan.image ? <img src={plan.image} className="w-full h-full object-cover" alt="" /> : '💪'}
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tight">{plan.name}</h3>
                                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{plan.duration_days} Days Access</p>
                                </div>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-slate-800">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Base Price</span>
                                    <span className="text-white font-bold">৳{plan.price}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Processing Fee</span>
                                    <span className="text-green-500 font-bold uppercase text-[10px]">Free</span>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                                    <span className="text-white font-black uppercase text-xs tracking-widest">Total Amount</span>
                                    <span className="text-3xl font-black text-red-500 tracking-tighter">৳{plan.price}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4 text-slate-500">
                            <div className="mt-1">🛡️</div>
                            <p className="text-[10px] uppercase font-bold leading-relaxed tracking-wider">
                                Your transaction is secured by SSLCommerz. We do not store your credit card information on our servers.
                            </p>
                        </div>
                    </div>

                    {/* Middle: Customer Info Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-slate-900/30 border border-slate-800 p-10 rounded-[3rem] backdrop-blur-xl h-full">
                            <div className="mb-10 text-center lg:text-left">
                                <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Order Information</h2>
                                <p className="text-slate-500 text-sm font-medium">Please provide your details for the membership record.</p>
                            </div>

                            <form onSubmit={handlePayment} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-4">Full Name</label>
                                        <input
                                            type="text"
                                            name="cus_name"
                                            value={formData.cus_name}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="John Doe"
                                            className="w-full bg-slate-950 border border-slate-800 text-white px-6 py-4 rounded-2xl focus:outline-none focus:border-red-600 transition-all placeholder:text-slate-700"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-4">Email Address</label>
                                        <input
                                            type="email"
                                            name="cus_email"
                                            value={formData.cus_email}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="john@example.com"
                                            className="w-full opacity-50 bg-slate-950 border border-slate-800 text-white px-6 py-4 rounded-2xl focus:outline-none focus:border-red-600 transition-all placeholder:text-slate-700"
                                            readOnly={!!user?.email}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-4">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="cus_phone"
                                            value={formData.cus_phone}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="+8801XXXXXXXXX"
                                            className="w-full bg-slate-950 border border-slate-800 text-white px-6 py-4 rounded-2xl focus:outline-none focus:border-red-600 transition-all placeholder:text-slate-700"
                                        />
                                    </div>
                                    <div className="space-y-2 opacity-0 pointer-events-none md:block hidden">
                                        {/* Spacer */}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-4">Delivery/Billing Address</label>
                                    <textarea
                                        name="cus_address"
                                        value={formData.cus_address}
                                        onChange={handleInputChange}
                                        required
                                        rows="3"
                                        placeholder="Enter your full address here..."
                                        className="w-full bg-slate-950 border border-slate-800 text-white px-6 py-4 rounded-2xl focus:outline-none focus:border-red-600 transition-all placeholder:text-slate-700 resize-none"
                                    ></textarea>
                                </div>

                                <div className="pt-8">
                                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-red-600/10 text-center">
                                        <div className="mb-8">
                                            <img src="https://securepay.sslcommerz.com/gw/images/logo/logo.png" className="h-8 mx-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500" alt="SSLCommerz" />
                                        </div>

                                        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4">Complete Payment</h2>
                                        <p className="text-slate-500 text-sm mb-10">You will be redirected via a secure connection to the Payment Gateway.</p>

                                        {paymentError && (
                                            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-xs font-bold uppercase tracking-widest border border-red-100">
                                                {paymentError}
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={paymentLoading}
                                            className={`w-full py-6 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-xl active:scale-95
                                                ${paymentLoading
                                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                    : 'bg-red-600 text-white hover:bg-red-700 shadow-red-600/20'
                                                }`}
                                        >
                                            {paymentLoading ? (
                                                <div className="flex items-center justify-center space-x-2">
                                                    <div className="animate-spin h-4 w-4 border-2 border-slate-300 border-t-slate-600 rounded-full"></div>
                                                    <span>Redirecting...</span>
                                                </div>
                                            ) : (
                                                'Securely Pay Now'
                                            )}
                                        </button>

                                        <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-4 gap-4 opacity-30 grayscale">
                                            <div className="text-2xl">💳</div>
                                            <div className="text-2xl">🏦</div>
                                            <div className="text-2xl">📱</div>
                                            <div className="text-2xl">📶</div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Checkout;