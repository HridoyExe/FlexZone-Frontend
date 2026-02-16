import { useState } from 'react';
import apiClient from '../../services/apiClient';

const usePayments = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const initiateMembershipPayment = async (planId, customerData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await apiClient.post('/api/payments/initiate/', {
                plan_id: planId,
                ...customerData
            });


            if (response.data && response.data.payment_url) {
                window.location.href = response.data.payment_url;
            } else {
                throw new Error('Payment URL not received from server');
            }
        } catch (err) {
            console.error('Payment initiation failed:', err);
            setError(err.response?.data?.error || err.message || 'Payment failed to initiate');
            setLoading(false);
        }
    };

    return {
        initiateMembershipPayment,
        loading,
        error
    };
};

export default usePayments;
