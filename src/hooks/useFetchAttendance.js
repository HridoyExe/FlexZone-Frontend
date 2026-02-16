import { useState, useEffect } from "react";
import apiClient from "../services/apiClient";

const useFetchAttendance = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAttendance = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await apiClient.get("/api/attendance/");
            if (Array.isArray(response.data)) {
                setAttendance(response.data);
            } else if (response.data?.results) {
                setAttendance(response.data.results);
            } else {
                setAttendance([]);
            }
        } catch (err) {
            console.error("Failed to fetch attendance:", err);
            setError("Could not load attendance data.");
        } finally {
            setLoading(false);
        }
    };

  
    const markAttendance = async (data) => {
        try {
            const response = await apiClient.post("/api/attendance/", data);
            setAttendance(prev => [response.data, ...prev]);
            return response.data;
        } catch (err) {
            console.error("Failed to mark attendance:", err);
            throw err;
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, []);

    return {
        attendance,
        loading,
        error,
        fetchAttendance,
        markAttendance
    };
};

export default useFetchAttendance;
