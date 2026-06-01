import { useState } from "react";

function Builders() {
  const [search, setSearch] = useState("");

  const builders = [
    {
      id: 1,
      name: "Roy Construction",
      owner: "Arindam Roy",
      rating: 4.8,
      experience: 15,
      location: "Kolkata",
      projects: 120,
      phone: "+91 98765 43210",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a",
      specialty: "Residential Projects",
    },
    {
      id: 2,
      name: "Bengal Builders",
      owner: "Subham Ghosh",
      rating: 4.6,
      experience: 10,
      location: "Howrah",
      projects: 95,
      phone: "+91 91234 56789",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      specialty: "Commercial Projects",
    },
    {
      id: 3,
      name: "Elite Construction",
      owner: "Rahul Sen",
      rating: 4.9,
      experience: 18,
      location: "Salt Lake",
      projects: 160,
      phone: "+91 99887 76655",
      image:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e",
      specialty: "Premium Homes",
    },
  ];

  const filteredBuilders = builders.filter((builder) =>
    builder.location.toLowerCase().includes(search.toLowerCase()) ||
    builder.name.toLowerCase().includes(search.toLowerCase()) ||
    builder.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-6 pb-16">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-bold uppercase tracking-widest">
            Builder Directory
          </p>

          <h1 className="text-5xl font-extrabold mt-3">
            Find Trusted Builders
          </h1>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Compare experienced builders near Kolkata, check ratings,
            completed projects, and contact the best construction partner.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-lg mb-10">
          <input
            type="text"
            placeholder="Search by location, builder name, or specialty..."
            className="w-full p-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {filteredBuilders.map((builder) => (
            <div
              key={builder.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition"
            >
              <div className="relative">
                <img
                  src={builder.image}
                  alt={builder.name}
                  className="h-64 w-full object-cover"
                />

                <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                  ⭐ {builder.rating}
                </div>

                <div className="absolute bottom-4 right-4 bg-black/80 text-white px-4 py-2 rounded-full text-sm">
                  {builder.projects}+ Projects
                </div>
              </div>

              <div className="p-6">

                <h2 className="text-2xl font-bold">
                  {builder.name}
                </h2>

                <p className="text-gray-500 mt-1">
                  Owner: {builder.owner}
                </p>

                <div className="mt-5 space-y-3 text-gray-700">

                  <p>
                    🏗️ Specialty: <b>{builder.specialty}</b>
                  </p>

                  <p>
                    📍 Location: <b>{builder.location}</b>
                  </p>

                  <p>
                    ⏳ Experience: <b>{builder.experience} Years</b>
                  </p>

                  <p>
                    📞 Contact: <b>{builder.phone}</b>
                  </p>

                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">

                  <button className="bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition">
                    Contact
                  </button>

                  <button className="border border-orange-500 text-orange-500 py-3 rounded-xl font-bold hover:bg-orange-500 hover:text-white transition">
                    View Profile
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

        {filteredBuilders.length === 0 && (
          <div className="text-center bg-white p-10 rounded-2xl shadow mt-8">
            <h2 className="text-2xl font-bold">
              No builders found
            </h2>

            <p className="text-gray-500 mt-2">
              Try searching Kolkata, Howrah, Salt Lake, Residential, or Commercial.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Builders;