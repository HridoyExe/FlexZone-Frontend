import { useState, useEffect } from "react";
import authApiClient from "../services/authApiClient";

const useAuth = () => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [authTokens, setAuthTokens] = useState(() => {
    const tokens = localStorage.getItem("authTokens");
    return tokens ? JSON.parse(tokens) : null;
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch user profile
  const fetchUserProfile = async (token = authTokens) => {
    if (!token?.access) return;
    setLoading(true);
    try {
      const res = await authApiClient.get("/auth/users/me/", {
        headers: { Authorization: `JWT ${token.access}` },
      });
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
    } catch (err) {
      console.error(err);
      setUser(null);
      setAuthTokens(null);
      localStorage.removeItem("user");
      localStorage.removeItem("authTokens");
    } finally {
      setLoading(false);
    }
  };

  // Login
  const loginUser = async ({ email, password }) => {
    setErrorMsg("");
    try {
      const res = await authApiClient.post("/auth/jwt/create/", { email, password });
      setAuthTokens(res.data);
      localStorage.setItem("authTokens", JSON.stringify(res.data));
      await fetchUserProfile(res.data);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.detail || "Login failed. Check credentials.";
      setErrorMsg(message);
      return { success: false, message };
    }
  };

  // Logout
  const logoutUser = () => {
    setUser(null);
    setAuthTokens(null);
    localStorage.removeItem("authTokens");
    localStorage.removeItem("user");
  };

  // registerUser
  const registerUser = async (userData) => {
  setErrorMsg("");
  try {
    const response = await authApiClient.post("/auth/users/", userData);
    console.log("Registration response:", response.data); 
    return { 
      success: true, 
      message: "Registration successful! Check your email to activate account." 
    };
  } catch (err) {
    console.log("Registration error:", err.response); 
    const message = err.response?.data 
      ? Object.values(err.response.data).flat().join("\n") 
      : "Registration failed!";
    setErrorMsg(message);
    return { success: false, message };
  }
};


  // Update Profile
  const updateUserProfile = async (data) => {
    setErrorMsg("");
    try {
      const res = await authApiClient.patch("/auth/users/me/", data, {
        headers: { Authorization: `JWT ${authTokens?.access}` },
      });
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      return { success: true, message: "Profile updated successfully!" };
    } catch (err) {
      const message = err.response?.data ? Object.values(err.response.data).flat().join("\n") : "Profile update failed!";
      setErrorMsg(message);
      return { success: false, message };
    }
  };

  // Change Password
  const changePassword = async (data) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/set_password/", data, {
        headers: { Authorization: `JWT ${authTokens?.access}` },
      });
      return { success: true, message: "Password changed successfully!" };
    } catch (err) {
      const message = err.response?.data ? Object.values(err.response.data).flat().join("\n") : "Password change failed!";
      setErrorMsg(message);
      return { success: false, message };
    }
  };

  // reset password
  const resetPassword = async (data) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/reset_password/", data);
      return { success: true, message: "Password reset email sent!" };
    } catch (err) {
      const message = err.response?.data ? Object.values(err.response.data).flat().join("\n") : "Reset request failed!";
      setErrorMsg(message);
      return { success: false, message };
    }
  };

  // confrimPassword
  const confirmPassword = async (data) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/reset_password_confirm/", data);
      return { success: true, message: "Password has been reset successfully!" };
    } catch (err) {
      const message = err.response?.data ? Object.values(err.response.data).flat().join("\n") : "Reset confirm failed!";
      setErrorMsg(message);
      return { success: false, message };
    }
  };

  // Resend  Mail
  const resendActivation = async (data) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/resend_activation/", data);
      return { success: true, message: "Activation email sent!" };
    } catch (err) {
      const message = err.response?.data ? Object.values(err.response.data).flat().join("\n") : "Resend activation failed!";
      setErrorMsg(message);
      return { success: false, message };
    }
  };

  useEffect(() => {
    if (authTokens) fetchUserProfile(authTokens);
  }, []);

  return {
    user,
    authTokens,
    loading,
    errorMsg,
    loginUser,
    logoutUser,
    registerUser,
    updateUserProfile,
    changePassword,
    resetPassword,
    confirmPassword,
    resendActivation,
  };
};

export default useAuth;
