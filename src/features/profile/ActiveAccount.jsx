import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import authApiClient from "../../services/authApiClient";

const ActivateAccount = () => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const { uid, token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    authApiClient
      .post("/auth/users/activation/", { uid, token })
      .then(() => {
        setMessage("Your account has been activated successfully!");
        setTimeout(() => navigate("/login"), 3000);
      })
      .catch(() => {
        setError("Activation failed. The link may be invalid or expired.");
      })
      .finally(() => setLoading(false));
  }, [uid, token, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center transition-all duration-300">

        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Account Activation
        </h2>

        {loading && (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="animate-spin text-indigo-600" size={50} />
            <p className="text-gray-600">Activating your account...</p>
          </div>
        )}

        {message && (
          <div className="flex flex-col items-center gap-4 text-green-600">
            <CheckCircle size={60} />
            <p className="font-semibold text-lg">{message}</p>
            <p className="text-sm text-gray-500">
              Redirecting to login page...
            </p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center gap-4 text-red-600">
            <XCircle size={60} />
            <p className="font-semibold text-lg">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivateAccount;
