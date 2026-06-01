import { useState } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../services/supabase";

function Login() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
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

  return (
    <div className="min-h-screen pt-28 px-6 pb-16 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white">
      <div className="max-w-md mx-auto bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[2rem] shadow-2xl">
        <h1 className="text-4xl font-extrabold mb-3">
          User Login
        </h1>

        <p className="text-gray-300 mb-8">
          Login using your email OTP / magic link.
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
              className="w-full bg-orange-500 py-4 rounded-xl font-bold hover:bg-orange-600 transition"
            >
              {loading ? "Sending..." : "Send Login OTP"}
            </button>
          </form>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">📧</div>

            <h2 className="text-2xl font-bold text-orange-400">
              Check Your Email
            </h2>

            <p className="text-gray-300 mt-4">
              We sent a login link / OTP to:
            </p>

            <p className="font-bold mt-2">
              {email}
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 bg-orange-500 px-6 py-3 rounded-xl font-bold"
            >
              Go Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;