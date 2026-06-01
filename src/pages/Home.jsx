import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />

      <Hero />

      <section className="py-20 bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-6 text-center">

          <div className="bg-white/10 p-6 rounded-2xl">
            <h2 className="text-4xl font-bold text-orange-500">
              250+
            </h2>
            <p className="mt-2">Verified Builders</p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl">
            <h2 className="text-4xl font-bold text-orange-500">
              1200+
            </h2>
            <p className="mt-2">Orders Delivered</p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl">
            <h2 className="text-4xl font-bold text-orange-500">
              5000+
            </h2>
            <p className="mt-2">Happy Customers</p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl">
            <h2 className="text-4xl font-bold text-orange-500">
              ₹10Cr+
            </h2>
            <p className="mt-2">Projects Managed</p>
          </div>

        </div>
      </section>

      <section className="py-24 px-8 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-4">
          Why Choose ConstructCraft?
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Everything needed for construction planning, builder discovery,
          material shopping, and project management in one platform.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              Cost Estimation
            </h3>

            <p className="text-gray-600 leading-7">
              Calculate construction costs instantly based on area,
              floors, material quality, labour cost, and project type.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              Builder Discovery
            </h3>

            <p className="text-gray-600 leading-7">
              Find trusted builders near Kolkata and compare profiles,
              experience, ratings, and completed projects.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              Material Marketplace
            </h3>

            <p className="text-gray-600 leading-7">
              Purchase cement, steel, bricks, sand, and other materials
              with transparent pricing and order tracking.
            </p>
          </div>

        </div>
      </section>

      <Features />

      <section className="py-24 bg-orange-500 text-white text-center px-6">
        <h2 className="text-5xl font-bold mb-6">
          Ready To Build Your Dream Project?
        </h2>

        <p className="text-xl mb-10 max-w-3xl mx-auto">
          Get cost estimates, find trusted builders, and purchase
          materials all in one platform.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/calculator"
            className="bg-white text-orange-500 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition"
          >
            Estimate Cost
          </Link>

          <Link
            to="/builders"
            className="border border-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-orange-500 transition"
          >
            Find Builders
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;