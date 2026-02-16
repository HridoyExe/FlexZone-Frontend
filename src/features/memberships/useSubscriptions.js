import { useState, useEffect } from "react";
import apiClient from "../../services/apiClient";

const useSubscriptions = () => {
    const [subscription, setSubscription] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUserSubscription = async () => {
        setLoading(true);
        try {
        
            const res = await apiClient.get("/api/subscriptions/");

            if (res.data && Array.isArray(res.data)) {
                setSubscription(res.data[0] || null);
            } else if (res.data && res.data.results && Array.isArray(res.data.results)) {
                setSubscription(res.data.results[0] || null);
            }
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch subscription:", err);
            setError(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserSubscription();
    }, []);

    return {
        subscription,
        loading,
        error,
        fetchUserSubscription,
    };
};

export default useSubscriptions;
