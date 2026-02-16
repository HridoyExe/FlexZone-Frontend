import { useState, useEffect } from "react";
import apiClient from "../../services/apiClient";

const useFitnessClasses = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // fetch
    const fetchClasses = async () => {
        setLoading(true);
        try {
            const res = await apiClient.get("/api/fitness-classes/?page_size=50");

            if (Array.isArray(res.data)) {
                setClasses(res.data);
            } else if (res.data?.results) {
                setClasses(res.data.results);
            } else {
                setClasses([]);
            }

        } catch (err) {
            console.error("Fetch classes failed:", err);
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    // crete
    const createClass = async (data) => {
        try {
            const res = await apiClient.post("/api/fitness-classes/", data);
            setClasses(prev => [...prev, res.data]);
            return res.data;
        } catch (err) {
            console.error("Create class failed:", err);
            throw err;
        }
    };

    // update
    const updateClass = async (id, data) => {
        try {
            const res = await apiClient.put(`/api/fitness-classes/${id}/`, data);

            setClasses(prev =>
                prev.map(c => c.id === id ? res.data : c)
            );

            return res.data;
        } catch (err) {
            console.error("Update class failed:", err);
            throw err;
        }
    };

    // delete
    const deleteClass = async (id) => {
        try {
            await apiClient.delete(`/api/fitness-classes/${id}/`);

            setClasses(prev =>
                prev.filter(c => c.id !== id)
            );
        } catch (err) {
            console.error("Delete class failed:", err);
            throw err;
        }
    };

    // get class
    const getClass = async (id) => {
        try {
            const res = await apiClient.get(`/api/fitness-classes/${id}/`);
            return res.data;
        } catch (err) {
            console.error("Get single class failed:", err);
            throw err;
        }
    };

    useEffect(() => {
        fetchClasses();
    }, []);

    return {
        classes,
        loading,
        error,
        fetchClasses,
        createClass,
        updateClass,
        deleteClass,
        getClass,
    };
};

export default useFitnessClasses;
