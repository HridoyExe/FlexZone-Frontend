import { useState, useEffect } from "react";
import authApiClient from "../../services/authApiClient";
import apiClient from "../../services/apiClient";
const useMemberships = () => {
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch 

  const fetchMemberships = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get("/api/memberships/?page_size=50");

      console.log("Memberships response:", res.data);
      if (res.data && Array.isArray(res.data)) {
        setMemberships(res.data);
      } else if (res.data && res.data.results && Array.isArray(res.data.results)) {
        setMemberships(res.data.results);
      } else {
        console.warn("Unexpected memberships response structure:", res.data);
        setMemberships([]);
      }
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch memberships:", err);
      setError(err);
      setLoading(false);
    }
  };

  //create
  const createMembership = async (membershipData) => {
    try {
      const res = await apiClient.post("/api/memberships/", membershipData);
      setMemberships((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      console.error("Failed to create membership:", err);
      throw err;
    }
  };

  // Update 
  const updateMembership = async (id, membershipData) => {
    try {
      const res = await apiClient.put(`/api/memberships/${id}/`, membershipData);
      setMemberships((prev) =>
        prev.map((m) => (m.id === id ? res.data : m))
      );
      return res.data;
    } catch (err) {
      console.error("Failed to update membership:", err);
      throw err;
    }
  };

  // Delete 
  const deleteMembership = async (id) => {
    try {
      await apiClient.delete(`/api/memberships/${id}/`);
      setMemberships((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error("Failed to delete membership:", err);
      throw err;
    }
  };

  // Fetch single membership 
  const getMembership = async (id) => {
    try {
      const res = await apiClient.get(`/api/memberships/${id}/`);
      return res.data;
    } catch (err) {
      console.error("Failed to get membership:", err);
      throw err;
    }
  };


  useEffect(() => {
    fetchMemberships();
  }, []);

  return {
    memberships,
    loading,
    error,
    fetchMemberships,
    createMembership,
    updateMembership,
    deleteMembership,
    getMembership,
  };
};

export default useMemberships;
