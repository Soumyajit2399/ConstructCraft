import { useEffect, useState } from "react";

function AdminBuilders() {
  const [builders, setBuilders] = useState([]);
  const token = localStorage.getItem("adminToken");

  const loadBuilders = async () => {
    const res = await fetch("http://localhost:5000/api/builders");
    const data = await res.json();
    setBuilders(data || []);
  };

  const updateBuilder = async (id, action) => {
    await fetch(`http://localhost:5000/api/builders/${id}/${action}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    loadBuilders();
  };

  useEffect(() => {
    loadBuilders();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 pt-28 px-6 pb-16">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-extrabold mb-8">
          Builder Management
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {builders.map((builder) => (
            <div key={builder.id} className="bg-white p-6 rounded-3xl shadow">
              <h2 className="text-2xl font-bold">{builder.name}</h2>
              <p className="text-gray-500">{builder.location}</p>
              <p className="text-orange-500 font-bold mt-2">
                ⭐ {builder.rating}
              </p>
              <p className="text-gray-500">{builder.specialty}</p>

              <p className="mt-3 font-bold">
                Status: {builder.status || "Pending"}
              </p>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => updateBuilder(builder.id, "approve")}
                  className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateBuilder(builder.id, "reject")}
                  className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminBuilders;