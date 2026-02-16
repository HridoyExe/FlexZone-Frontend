import { useState, useEffect } from "react";
import apiClient from "../services/apiClient";

const useFetchClassBookings = (shouldFetch = true) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(shouldFetch);
  const [error, setError] = useState(null);

  // GET ALL (List)
  const fetchBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.get("/api/class-bookings/?page_size=50");

      if (Array.isArray(res.data)) {
        setBookings(res.data);
      } else if (res.data?.results) {
        setBookings(res.data.results);
      } else {
        setBookings([]);
      }
    } catch (err) {
      console.error("Fetch bookings failed:", err);
      setError("Failed to fetch bookings!");
    } finally {
      setLoading(false);
    }
  };

  // CREATE (Book Class)
  const createBooking = async (classId) => {
    try {
      const response = await apiClient.post("/api/class-bookings/", {
        fitness_class: classId
      });
      setBookings(prev => [response.data, ...prev]);
      return response.data;
    } catch (err) {
      console.error("Create booking failed:", err);
      throw err;
    }
  };

  // DELETE (Cancel Booking)
  const deleteBooking = async (id) => {
    try {
      await apiClient.delete(`/api/class-bookings/${id}/`);
      setBookings(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error("Delete booking failed:", err);
      throw err;
    }
  };

  useEffect(() => {
    if (shouldFetch) {
      fetchBookings();
    }
  }, [shouldFetch]);

  return {
    bookings,
    loading,
    error,
    fetchBookings,
    createBooking,
    deleteBooking,
  };
};

export default useFetchClassBookings;
