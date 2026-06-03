import { useState } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../services/supabase";

function AdminLogin() {
  const [email, setEmail] = useState("admin@constructcraft.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("admins")
        .select("*")
        .eq("email", email)
        .eq("password", password)
        .single();

      if (error || !data) {
        alert("Invalid email or password");
        return;
      }

      localStorage.setItem("adminToken", "admin-authenticated");
      localStorage.setItem("adminUser", JSON.stringify(data));

      alert("Admin Login Successful");
      navigate("/admin");
    } catch (error) {
      console.log(error);
      alert("Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 flex items-center justify-center px-6">
      <form
        onSubmit={handleLogin}
        className="relative z-10 bg-white w-full max-w-md p-8 rounded-[2rem] shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🏗️</div>

          <h1 className="text-4xl font-extrabold text-slate-900">
            Admin Login
          </h1>

          <p className="text-gray-500 mt-2">
            ConstructCraft Management Portal
          </p>
        </div>

        <input
          type="email"
          placeholder="Admin Email"
          className="w-full border p-4 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Admin Password"
          className="w-full border p-4 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-orange-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition disabled:bg-gray-400"
        >
          {loading ? "Logging in..." : "Login as Admin"}
        </button>

        <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl mt-6">
          <p className="font-bold text-orange-600 mb-2">Demo Credentials</p>
          <p>
            Email: <b>admin@constructcraft.com</b>
          </p>
          <p>
            Password: <b>admin123</b>
          </p>
        </div>

        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-orange-500 hover:underline"
          >
            ← Back To Home
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminLogin;