import { useEffect, useState } from "react";

function MaterialRates() {
  const [rates, setRates] = useState([
    {
      name: "Cement",
      price: "₹420 / bag",
      trend: "up",
      change: "+2.4%",
    },
    {
      name: "Steel",
      price: "₹65,000 / ton",
      trend: "down",
      change: "-1.2%",
    },
    {
      name: "Bricks",
      price: "₹8 / piece",
      trend: "stable",
      change: "0%",
    },
    {
      name: "Sand",
      price: "₹2,200 / load",
      trend: "up",
      change: "+3.1%",
    },
  ]);

  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-6 pb-16">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-3">
          Live Material Rates
        </h1>

        <p className="text-gray-500 mb-10">
          Kolkata construction material rates updated recently.
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          {rates.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow-lg hover:-translate-y-2 transition"
            >
              <h2 className="text-2xl font-bold">
                {item.name}
              </h2>

              <p className="text-3xl font-bold text-orange-500 mt-4">
                {item.price}
              </p>

              <p
                className={`mt-4 font-semibold ${
                  item.trend === "up"
                    ? "text-red-500"
                    : item.trend === "down"
                    ? "text-green-600"
                    : "text-gray-500"
                }`}
              >
                {item.trend === "up"
                  ? "↑"
                  : item.trend === "down"
                  ? "↓"
                  : "→"}{" "}
                {item.change}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg mt-10">
          <h2 className="text-2xl font-bold mb-2">
            Rate Update Status
          </h2>

          <p className="text-gray-600">
            Last refreshed: {lastUpdated.toLocaleTimeString()}
          </p>

          <p className="text-sm text-gray-500 mt-3">
            For the project demo, these rates simulate live market updates.
            In production, rates can be updated from supplier APIs or the admin panel.
          </p>
        </div>

      </div>
    </div>
  );
}

export default MaterialRates;