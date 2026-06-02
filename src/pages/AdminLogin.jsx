import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../services/apiClient";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setDevOtp("");

    try {
      const response = await apiClient.post("/auth/admin-login", {
        email,
        password,
      });

      setDevOtp(response.data?.devOtp || "");
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.error || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await apiClient.post("/auth/verify-otp", {
        email,
        otp,
      });

      const { token, role } = response.data;

      localStorage.setItem("authToken", token);
      localStorage.setItem("userRole", role);
      localStorage.setItem("userEmail", email);

      alert("OTP verified. Welcome Admin!");
      navigate("/builders");
    } catch (err) {
      setError(err.response?.data?.error || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/40"></div>

      <form
        onSubmit={step === 1 ? handleLogin : handleVerifyOtp}
        className="relative z-10 bg-white/95 backdrop-blur-md w-full max-w-md p-8 rounded-3xl shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">{step === 1 ? "Admin" : "OTP"}</div>
          <h1 className="text-4xl font-bold">
            {step === 1 ? "Admin Login" : "Enter OTP"}
          </h1>
          <p className="text-gray-500 mt-2">
            {step === 1
              ? "Login to access admin builder controls."
              : `Enter the OTP generated for ${email}.`}
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {devOtp && (
          <div className="bg-orange-100 border border-orange-300 text-orange-800 px-4 py-3 rounded-lg mb-4 text-center">
            Demo OTP: <b>{devOtp}</b>
          </div>
        )}

        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Admin Email"
              className="w-full border border-gray-300 p-4 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />

            <input
              type="password"
              placeholder="Admin Password"
              className="w-full border border-gray-300 p-4 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter OTP"
              className="w-full border border-gray-300 p-4 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-orange-500 text-center tracking-widest"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              disabled={loading}
              required
            />

            <button
              type="button"
              onClick={() => {
                setStep(1);
                setOtp("");
                setDevOtp("");
                setError("");
              }}
              className="w-full mb-4 text-orange-600 font-bold"
              disabled={loading}
            >
              Change Admin Email
            </button>
          </>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-4 rounded-xl hover:shadow-lg transition disabled:opacity-50"
          disabled={loading}
        >
          {loading
            ? "Processing..."
            : step === 1
            ? "Send Admin OTP"
            : "Verify OTP"}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
