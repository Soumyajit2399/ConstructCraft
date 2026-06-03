import { useEffect, useState } from "react";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const token = localStorage.getItem("adminToken");

    const response = await fetch(
      "http://localhost:5000/api/orders/admin/all",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();
    setOrders(data);
  };

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("adminToken");

    await fetch(
      `http://localhost:5000/api/orders/admin/${id}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    loadOrders();
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 pt-28 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-extrabold mb-10">
          Order Management
        </h1>

        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-6 rounded-3xl shadow"
            >
              <div className="flex justify-between flex-wrap gap-4">
                <div>
                  <h2 className="font-bold text-xl">
                    Order #{order.id.slice(0, 8)}
                  </h2>

                  <p>{order.customer_email}</p>

                  <p>
                    ₹
                    {Number(
                      order.total_amount || order.total || 0
                    ).toLocaleString()}
                  </p>
                </div>

                <div>
                  <p className="font-bold">
                    {order.status}
                  </p>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value)
                    }
                    className="border p-2 rounded-xl mt-2"
                  >
                    <option>Placed</option>
                    <option>Processing</option>
                    <option>Packed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminOrders;