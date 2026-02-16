import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuthContext from "../../hooks/useAuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";

const ConfirmPassword = () => {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const [new_password, setNewPassword] = useState("");
  const [re_new_password, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const { confirmPassword } = useAuthContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (new_password !== re_new_password) {
      setErrorMsg("Passwords do not match!");
      return;
    }

    setSubmitting(true);
    const result = await confirmPassword({ uid, token, new_password, re_new_password });
    setSubmitting(false);

    if (result.success) {
      setSuccessMsg("Password reset successfully!");
      setTimeout(() => navigate("/login"), 3000);
    } else {
      setErrorMsg(result.message || "Failed to reset password.");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-gray-800 text-gray-100 py-8 px-6 shadow-lg rounded-lg w-full">
      <h2 className="text-2xl font-bold mb-6 text-center text-white">Reset Password Confirm</h2>

      {errorMsg && <p className="text-red-500 mb-4">{errorMsg}</p>}
      {successMsg && <p className="text-green-500 mb-4">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-300">New Password</label>
          <input
            type={showPassword ? "text" : "password"}
            required
            value={new_password}
            onChange={(e) => setNewPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-gray-700 text-gray-100 placeholder-gray-400 border border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
            placeholder="Enter new password"
          />
          <span onClick={() => setShowPassword(prev => !prev)} className="absolute right-3 top-2/3 -translate-y-1/2 cursor-pointer text-gray-300">
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-300">Confirm Password</label>
          <input
            type={showConfirm ? "text" : "password"}
            required
            value={re_new_password}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-gray-700 text-gray-100 placeholder-gray-400 border border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
            placeholder="Confirm new password"
          />
          <span onClick={() => setShowConfirm(prev => !prev)} className="absolute right-3 top-2/3 -translate-y-1/2 cursor-pointer text-gray-300">
            {showConfirm ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        <button type="submit" disabled={submitting} className="w-full bg-red-600 py-2 rounded-md text-white hover:bg-red-700 transition">
          {submitting ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
};

export default ConfirmPassword;
