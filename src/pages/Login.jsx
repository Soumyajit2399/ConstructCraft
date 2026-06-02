import { useState } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../services/supabase";

function Login() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const sendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        data: {
          full_name: fullName,
        },
        emailRedirectTo: window.location.origin,
      },
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setSent(true);
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email",
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login successful!");
    navigate("/");
  };

  return (
    <div className="min-h-screen pt-28 px-6 pb-16 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white">
      <div className="max-w-md mx-auto bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[2rem] shadow-2xl">
        <h1 className="text-4xl font-extrabold mb-3">
          User Login
        </h1>

        <p className="text-gray-300 mb-8">
          Login using your email OTP.
        </p>

        {!sent ? (
          <form onSubmit={sendOtp}>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-white/90 text-black p-4 rounded-xl mb-4"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white/90 text-black p-4 rounded-xl mb-5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 py-4 rounded-xl font-bold hover:bg-orange-600 transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Login OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="text-center">
            <div className="text-5xl mb-4">OTP</div>

            <h2 className="text-2xl font-bold text-orange-400">
              Enter Email OTP
            </h2>

            <p className="text-gray-300 mt-4">
              We sent a login OTP to:
            </p>

            <p className="font-bold mt-2">
              {email}
            </p>

            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter OTP"
              className="w-full bg-white/90 text-black p-4 rounded-xl mt-6 mb-4 text-center tracking-widest"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 py-4 rounded-xl font-bold hover:bg-orange-600 transition disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              onClick={() => {
                setSent(false);
                setOtp("");
              }}
              className="mt-4 text-orange-300 font-bold"
            >
              Change Email
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;