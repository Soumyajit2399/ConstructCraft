import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { getDashboardStats } from "../services/dashboardService";

function Dashboard() {
  const [stats, setStats] = useState({
    orderCount: 0,
    builderCount: 0,
    productCount: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const data = await getDashboardStats();
    setStats(data);
    setLoading(false);
  };

  return (
    <DashboardLayout>
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-8 rounded-[2rem] mb-8 shadow-xl">
        <h1 className="text-5xl font-extrabold">
          Construction Command Center
        </h1>

        <p className="mt-3 text-white/90">
          Track orders, materials, builders and project progress from one smart dashboard.
        </p>
      </div>

      {loading ? (
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          Loading dashboard data...
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              ["Total Orders", stats.orderCount, "📦"],
              ["Builders", stats.builderCount, "🏗️"],
              ["Materials", stats.productCount, "🧱"],
              ["Active Projects", 2, "📊"],
            ].map(([title, value, icon]) => (
              <div
                key={title}
                className="bg-white p-6 rounded-3xl shadow-xl hover:-translate-y-2 transition"
              >
                <div className="text-4xl mb-3">{icon}</div>

                <h2 className="text-gray-500">
                  {title}
                </h2>

                <p className="text-4xl font-extrabold text-orange-500 mt-3">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-10">
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-2xl font-bold mb-6">
                Project Progress
              </h2>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between font-semibold">
                    <p>Residential House</p>
                    <p>70%</p>
                  </div>

                  <div className="bg-gray-200 h-4 rounded-full mt-3">
                    <div
                      className="bg-orange-500 h-4 rounded-full"
                      style={{ width: "70%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold">
                    <p>Commercial Building</p>
                    <p>45%</p>
                  </div>

                  <div className="bg-gray-200 h-4 rounded-full mt-3">
                    <div
                      className="bg-green-500 h-4 rounded-full"
                      style={{ width: "45%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold">
                    <p>Interior Finishing</p>
                    <p>30%</p>
                  </div>

                  <div className="bg-gray-200 h-4 rounded-full mt-3">
                    <div
                      className="bg-blue-500 h-4 rounded-full"
                      style={{ width: "30%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 text-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-2xl font-bold mb-6">
                Recent Activity
              </h2>

              <ul className="space-y-4">
                <li className="bg-white/10 p-4 rounded-2xl">
                  ✔ Order placed successfully
                </li>

                <li className="bg-white/10 p-4 rounded-2xl">
                  ✔ Builder contacted for residential house
                </li>

                <li className="bg-white/10 p-4 rounded-2xl">
                  ✔ Cost estimation generated
                </li>

                <li className="bg-white/10 p-4 rounded-2xl">
                  ✔ Invoice downloaded
                </li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-2xl font-bold mb-3">
                Material Orders
              </h2>

              <p className="text-gray-500">
                Track cement, steel, bricks and other material purchases.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-2xl font-bold mb-3">
                Builder Leads
              </h2>

              <p className="text-gray-500">
                Manage contacted builders and project inquiries.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-2xl font-bold mb-3">
                Project Reports
              </h2>

              <p className="text-gray-500">
                View project progress, invoices, and cost summaries.
              </p>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default Dashboard;