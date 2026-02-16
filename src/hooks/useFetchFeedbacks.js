import { useState, useEffect, useCallback } from "react";
import apiClient from "../services/apiClient";

const useFetchFeedbacks = (classId) => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchFeedbacks = useCallback(async () => {
        if (!classId) return;
        setLoading(true);
        try {
            const response = await apiClient.get(`/api/feedbacks/?fitness_class=${classId}`);
            if (Array.isArray(response.data)) {
                setFeedbacks(response.data);
            } else if (response.data?.results) {
                setFeedbacks(response.data.results);
            } else {
                setFeedbacks([]);
            }
        } catch (err) {
            console.error("Failed to fetch feedbacks:", err);
            setError("Could not load reviews.");
        } finally {
            setLoading(false);
        }
    }, [classId]);

    const addFeedback = async (data) => {
        try {
            const response = await apiClient.post("/api/feedbacks/", data);
            setFeedbacks(prev => [response.data, ...prev]);
            return response.data;
        } catch (err) {
            console.error("Failed to post feedback:", err);
            throw err;
        }
    };

    const updateFeedback = async (id, data) => {
        try {
            const response = await apiClient.patch(`/api/feedbacks/${id}/`, data);
            setFeedbacks(prev => prev.map(f => f.id === id ? response.data : f));
            return response.data;
        } catch (err) {
            console.error("Failed to update feedback:", err);
            throw err;
        }
    };

    const deleteFeedback = async (id) => {
        try {
            await apiClient.delete(`/api/feedbacks/${id}/`);
            setFeedbacks(prev => prev.filter(f => f.id !== id));
        } catch (err) {
            console.error("Failed to delete feedback:", err);
            throw err;
        }
    };

    useEffect(() => {
        fetchFeedbacks();
    }, [fetchFeedbacks]);

    return {
        feedbacks,
        loading,
        error,
        refreshFeedbacks: fetchFeedbacks,
        addFeedback,
        updateFeedback,
        deleteFeedback
    };
};

export default useFetchFeedbacks;
