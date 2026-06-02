import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../services/apiClient";
import { X, LogOut } from "lucide-react";

function Builders() {
  const [search, setSearch] = useState("");
  const [builders, setBuilders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    owner: "",
    rating: 4.5,
    experience: 0,
    location: "",
    projects: 0,
    phone: "",
    image: "",
    specialty: "",
    verified: true,
  });

  useEffect(() => {
    fetchBuilders();
    checkAdminStatus();
  }, []);

  const checkAdminStatus = () => {
    const authToken = localStorage.getItem("authToken");
    const userRole = localStorage.getItem("userRole");
    const email = localStorage.getItem("userEmail");
    
    setUserEmail(email || "");
    const isAdminUser = Boolean(authToken && userRole === "admin");
    setIsAdmin(isAdminUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    alert("Logged out successfully!");
    navigate("/admin-login");
  };

  const handleAddBuilderClick = () => {
    setShowAddForm((current) => !current);
  };

  const fetchBuilders = async () => {
    try {
      const response = await apiClient.get("/builders");
      setBuilders(response.data || []);
    } catch (error) {
      console.error("Error fetching builders:", error);
      setBuilders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" || name === "experience" || name === "projects" 
        ? parseFloat(value) 
        : value,
    }));
  };

  const handleAddBuilder = async (e) => {
    e.preventDefault();
    
    // Security check: Verify admin status before sending
    const authToken = localStorage.getItem("authToken");
    const userRole = localStorage.getItem("userRole");
    
    if (!authToken || userRole !== "admin") {
      alert("Only admin users can add builders!");
      return;
    }

    if (!formData.name || !formData.owner || !formData.location) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      await apiClient.post("/builders", formData);
      setFormData({
        name: "",
        owner: "",
        rating: 4.5,
        experience: 0,
        location: "",
        projects: 0,
        phone: "",
        image: "",
        specialty: "",
        verified: true,
      });
      setShowAddForm(false);
      fetchBuilders();
      alert("Builder added successfully!");
    } catch (error) {
      console.error("Error adding builder:", error);
      alert("Error adding builder. Please try again.");
    }
  };

  const filteredBuilders = builders.filter(
    (builder) =>
      builder.location?.toLowerCase().includes(search.toLowerCase()) ||
      builder.name?.toLowerCase().includes(search.toLowerCase()) ||
      builder.specialty?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen pt-28 px-6 pb-16 bg-[radial-gradient(circle_at_top_left,#fb923c,transparent_25%),linear-gradient(135deg,#020617,#0f172a,#431407)] text-white flex items-center justify-center">
        <div className="text-2xl font-bold">Loading builders...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 px-6 pb-16 bg-[radial-gradient(circle_at_top_left,#fb923c,transparent_25%),linear-gradient(135deg,#020617,#0f172a,#431407)] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 bg-white/10 backdrop-blur border border-white/20 p-5 rounded-2xl">
          {isAdmin ? (
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-gray-300">Admin verified with OTP</p>
                <p className="font-bold text-orange-300">{userEmail}</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleAddBuilderClick}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition"
                >
                  {showAddForm ? "Cancel" : "Add New Builder"}
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-5 rounded-lg transition"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-bold text-orange-300">Admin access required</p>
                <p className="text-gray-300">
                  Login with admin email, password, and OTP to add builders.
                </p>
              </div>

              <button
                onClick={() => navigate("/admin-login")}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                Admin OTP Login
              </button>
            </div>
          )}
        </div>

        {/* User Info & Logout */}
        {false && isAdmin && (
          <div className="mb-6 flex justify-between items-center bg-white/10 backdrop-blur border border-white/20 p-4 rounded-lg">
            <div>
              <p className="text-sm text-gray-300">Logged in as</p>
              <p className="font-bold text-orange-300">👤 {userEmail}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}

        {/* Admin Add Button */}
        {false && isAdmin && (
          <div className="mb-6 flex justify-end">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition"
            >
              {showAddForm ? "Cancel" : "➕ Add New Builder"}
            </button>
          </div>
        )}

        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
              <div className="flex justify-between items-center p-6 border-b border-white/10">
                <h2 className="text-2xl font-bold">Add New Builder</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddBuilder} className="p-6 space-y-4">
                {!isAdmin && (
                  <div className="bg-orange-500/10 border border-orange-400/40 text-orange-200 p-4 rounded-xl">
                    Login with admin email, password, and OTP before submitting
                    this builder.
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Builder Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="e.g., Roy Construction"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Owner Name *
                    </label>
                    <input
                      type="text"
                      name="owner"
                      value={formData.owner}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="e.g., Arindam Roy"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="e.g., Kolkata"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Specialty
                    </label>
                    <input
                      type="text"
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="e.g., Residential Projects"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="e.g., +91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Rating
                    </label>
                    <input
                      type="number"
                      name="rating"
                      min="0"
                      max="5"
                      step="0.1"
                      value={formData.rating}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      name="experience"
                      min="0"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-orange-300 mb-2">
                      Total Projects
                    </label>
                    <input
                      type="number"
                      name="projects"
                      min="0"
                      value={formData.projects}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-orange-300 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    className="w-full bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g., https://images.unsplash.com/..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition"
                  >
                    Add Builder
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-10 items-center mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-orange-300 font-bold">
              🏗️ Verified Professionals
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
              Find Trusted
              <span className="text-orange-400"> Builders </span>
              Near You
            </h1>

            <p className="text-gray-300 mt-6 text-lg leading-8">
              Compare ratings, experience, project history, specialties and
              contact trusted builders for your construction work.
            </p>

            <button
              onClick={handleAddBuilderClick}
              className="mt-8 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl transition shadow-xl"
            >
              Add New Builder
            </button>

            {!isAdmin && (
              <p className="text-sm text-gray-300 mt-3">
                Admin OTP login is required before the form opens.
              </p>
            )}

            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              <div className="bg-white/10 border border-white/10 p-5 rounded-3xl backdrop-blur">
                <h2 className="text-3xl font-bold text-orange-400">{builders.length}+</h2>
                <p className="text-gray-300">Builders</p>
              </div>

              <div className="bg-white/10 border border-white/10 p-5 rounded-3xl backdrop-blur">
                <h2 className="text-3xl font-bold text-orange-400">4.8</h2>
                <p className="text-gray-300">Avg Rating</p>
              </div>

              <div className="bg-white/10 border border-white/10 p-5 rounded-3xl backdrop-blur">
                <h2 className="text-3xl font-bold text-orange-400">Kolkata</h2>
                <p className="text-gray-300">Service Area</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-orange-500/30 blur-3xl rounded-full"></div>

            <div className="relative bg-white/10 backdrop-blur-2xl p-8 rounded-[2rem] shadow-2xl border border-white/20">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-orange-500/10 rounded-[2rem]"></div>

              <div className="relative z-10">
                <h2 className="text-4xl font-extrabold mb-2">
                  Search Builders
                </h2>

                <p className="text-gray-300 mb-6">
                  Find builders by location, company name or project type.
                </p>

                <label className="font-bold text-sm text-orange-300">
                  Search
                </label>

                <input
                  type="text"
                  placeholder="Example: Kolkata, Howrah, Residential..."
                  className="w-full bg-white/90 text-slate-900 border border-white/30 p-4 rounded-xl mb-6 mt-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-black/30 border border-white/10 rounded-2xl p-4 text-center">
                    <h3 className="text-2xl font-bold text-orange-400">
                      {filteredBuilders.length}
                    </h3>
                    <p className="text-xs text-gray-300">
                      Results
                    </p>
                  </div>

                  <div className="bg-black/30 border border-white/10 rounded-2xl p-4 text-center">
                    <h3 className="text-2xl font-bold text-orange-400">
                      100%
                    </h3>
                    <p className="text-xs text-gray-300">
                      Verified
                    </p>
                  </div>

                  <div className="bg-black/30 border border-white/10 rounded-2xl p-4 text-center">
                    <h3 className="text-2xl font-bold text-orange-400">
                      Fast
                    </h3>
                    <p className="text-xs text-gray-300">
                      Contact
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {filteredBuilders.map((builder) => (
            <div
              key={builder.id}
              className="bg-white/10 backdrop-blur-2xl rounded-[2rem] overflow-hidden shadow-2xl hover:-translate-y-3 transition border border-white/20"
            >
              <div className="relative">
                <img
                  src={builder.image}
                  alt={builder.name}
                  className="h-72 w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow">
                  ⭐ {builder.rating}
                </div>

                <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow">
                  Verified
                </div>

                <div className="absolute bottom-5 left-5">
                  <h2 className="text-2xl font-extrabold">
                    {builder.name}
                  </h2>

                  <p className="text-gray-300">
                    {builder.projects}+ Projects
                  </p>
                </div>
              </div>

              <div className="p-7">
                <p className="text-gray-300">
                  Owner: <b className="text-white">{builder.owner}</b>
                </p>

                <div className="mt-5 space-y-3 text-gray-300">
                  <p>
                    🏗️ Specialty: <b className="text-white">{builder.specialty}</b>
                  </p>

                  <p>
                    📍 Location: <b className="text-white">{builder.location}</b>
                  </p>

                  <p>
                    ⏳ Experience: <b className="text-white">{builder.experience} Years</b>
                  </p>

                  <p>
                    📞 Contact: <b className="text-white">{builder.phone}</b>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-7">
                  <button className="bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition">
                    Contact
                  </button>

                  <button className="border border-white/40 text-white py-3 rounded-xl font-bold hover:bg-white hover:text-black transition">
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBuilders.length === 0 && (
          <div className="text-center bg-white/10 backdrop-blur-2xl border border-white/20 p-10 rounded-3xl shadow-xl mt-8">
            <h2 className="text-2xl font-bold">
              No builders found
            </h2>

            <p className="text-gray-300 mt-2">
              Try searching Kolkata, Howrah, Salt Lake, Residential, or Commercial.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Builders;
