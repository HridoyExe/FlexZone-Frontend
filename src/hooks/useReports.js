import { useState, useEffect } from "react";
import apiClient from "../services/apiClient";
const useReports = () => {
    const [membershipReport, setMembershipReport] = useState([]);
    const [attendanceReport, setAttendanceReport] = useState([]);
    const [subscriptionReport, setSubscriptionReport] = useState([]);
    const [feedbackReport, setFeedbackReport] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchReports = async () => {
        setLoading(true);
        setError(null);
        try {
            const [membershipRes, attendanceRes, subscriptionRes, feedbackRes] = await Promise.all([
                apiClient.get("/api/reports/membership/"),
                apiClient.get("/api/reports/attendance/"),
                apiClient.get("/api/reports/subscriptions/"),
                apiClient.get("/api/reports/feedback/")
            ]);

            setMembershipReport(membershipRes.data);
            setAttendanceReport(attendanceRes.data);
            setSubscriptionReport(subscriptionRes.data);
            setFeedbackReport(feedbackRes.data);
        } catch (err) {
            console.error("Failed to fetch reports:", err);
            setError("Could not load reports data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    return {
        reports: {
            membership: membershipReport,
            attendance: attendanceReport,
            subscriptions: subscriptionReport,
            feedback: feedbackReport
        },
        loading,
        error,
        refreshReports: fetchReports
    };
};

export default useReports;
