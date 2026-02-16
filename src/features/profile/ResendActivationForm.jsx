import { useState } from "react";
import useAuthContext from "../../hooks/useAuthContext";

const ResendActivationForm = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const { resendActivation } = useAuthContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    const result = await resendActivation({ email });
    setSubmitting(false);

    if (result.success) setSuccessMsg("Activation email sent!");
    else setErrorMsg(result.message || "Failed to resend activation email.");
  };

  return (
    <div className="max-w-md mx-auto bg-gray-800 text-gray-100 py-8 px-6 shadow-lg rounded-lg w-full">
      <h2 className="text-2xl font-bold mb-6 text-center text-white">Resend Activation</h2>

      {errorMsg && (
        <div className="bg-red-700 bg-opacity-20 border-l-4 border-red-500 p-4 mb-4 text-red-200 rounded">
          <p className="text-sm">{errorMsg}</p>
        </div>
      )}
      {successMsg && (
        <div className="bg-green-700 bg-opacity-20 border-l-4 border-green-500 p-4 mb-4 text-green-200 rounded">
          <p className="text-sm">{successMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-gray-700 text-gray-100 placeholder-gray-400 border border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
            placeholder="Enter your email"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${submitting ? "bg-red-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500`}
        >
          {submitting ? "Sending..." : "Resend Activation"}
        </button>
      </form>
    </div>
  );
};

export default ResendActivationForm;
