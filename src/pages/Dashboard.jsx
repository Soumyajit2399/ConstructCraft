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
      <div className="mb-10">
        <h1 className="text-5xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your construction projects from one place.
        </p>
      </div>

      {loading ? (
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          Loading dashboard data...
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
              <h2 className="text-gray-500">
                Total Orders
              </h2>

              <p className="text-4xl font-bold text-orange-500 mt-3">
                {stats.orderCount}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
              <h2 className="text-gray-500">
                Builders
              </h2>

              <p className="text-4xl font-bold text-orange-500 mt-3">
                {stats.builderCount}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
              <h2 className="text-gray-500">
                Materials
              </h2>

              <p className="text-4xl font-bold text-orange-500 mt-3">
                {stats.productCount}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
              <h2 className="text-gray-500">
                Active Projects
              </h2>

              <p className="text-4xl font-bold text-orange-500 mt-3">
                2
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">
                Project Progress
              </h2>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between">
                    <p>Residential House</p>
                    <p>70%</p>
                  </div>

                  <div className="bg-gray-200 h-3 rounded mt-2">
                    <div
                      className="bg-orange-500 h-3 rounded"
                      style={{ width: "70%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between">
                    <p>Commercial Building</p>
                    <p>45%</p>
                  </div>

                  <div className="bg-gray-200 h-3 rounded mt-2">
                    <div
                      className="bg-green-500 h-3 rounded"
                      style={{ width: "45%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">
                Recent Activity
              </h2>

              <ul className="space-y-3 text-gray-700">
                <li>✔ Order placed successfully</li>
                <li>✔ Builder contacted</li>
                <li>✔ Cost estimation generated</li>
                <li>✔ Invoice downloaded</li>
              </ul>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default Dashboard;