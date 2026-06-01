import { useState } from "react";

function Admin() {

  const [users] = useState(124);
  const [builders] = useState(38);
  const [products] = useState(62);
  const [orders] = useState(89);

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-6 pb-16">

      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <h1 className="text-5xl font-extrabold">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-3">
            Manage users, builders, products and orders.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500">
              Total Users
            </p>

            <h2 className="text-4xl font-bold text-orange-500 mt-3">
              {users}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500">
              Builders
            </p>

            <h2 className="text-4xl font-bold text-orange-500 mt-3">
              {builders}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500">
              Products
            </p>

            <h2 className="text-4xl font-bold text-orange-500 mt-3">
              {products}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <p className="text-gray-500">
              Orders
            </p>

            <h2 className="text-4xl font-bold text-orange-500 mt-3">
              {orders}
            </h2>
          </div>

        </div>

        {/* Recent Orders */}
        <div className="bg-white p-8 rounded-3xl shadow-lg mb-8">

          <h2 className="text-2xl font-bold mb-6">
            Recent Orders
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between border-b pb-3">
              <span>ORD-1001</span>
              <span>₹21,000</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span>ORD-1002</span>
              <span>₹35,000</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span>ORD-1003</span>
              <span>₹15,500</span>
            </div>

          </div>

        </div>

        {/* Management Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-8 rounded-3xl shadow-lg">

            <h2 className="text-2xl font-bold mb-4">
              User Management
            </h2>

            <p className="text-gray-500 mb-5">
              View and manage registered users.
            </p>

            <button className="bg-orange-500 text-white px-5 py-3 rounded-xl">
              Manage Users
            </button>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">

            <h2 className="text-2xl font-bold mb-4">
              Builder Management
            </h2>

            <p className="text-gray-500 mb-5">
              Approve and manage builders.
            </p>

            <button className="bg-orange-500 text-white px-5 py-3 rounded-xl">
              Manage Builders
            </button>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">

            <h2 className="text-2xl font-bold mb-4">
              Product Management
            </h2>

            <p className="text-gray-500 mb-5">
              Add or remove marketplace products.
            </p>

            <button className="bg-orange-500 text-white px-5 py-3 rounded-xl">
              Manage Products
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Admin;