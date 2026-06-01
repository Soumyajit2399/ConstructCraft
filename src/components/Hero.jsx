import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      text-white
      overflow-hidden
    "
    >
      <div
        className="
        absolute
        inset-0
        bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd')]
        bg-cover
        bg-center
      "
      ></div>

      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 text-center max-w-5xl px-6">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold leading-tight"
        >
          Build Smarter.
          <br />

          <span className="text-orange-500">
            Construct Better.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-xl text-gray-300"
        >
          Find Builders, Estimate Costs,
          Buy Materials and Manage
          Construction Projects From
          One Powerful Platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >

          <Link
            to="/builders"
            className="
            bg-orange-500
            px-8
            py-4
            rounded-xl
            font-semibold
            hover:bg-orange-600
            transition
          "
          >
            Find Builders
          </Link>

          <Link
            to="/calculator"
            className="
            border
            border-white
            px-8
            py-4
            rounded-xl
            font-semibold
            hover:bg-white
            hover:text-black
            transition
          "
          >
            Calculate Cost
          </Link>

        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
            <h2 className="text-4xl font-bold text-orange-500">
              250+
            </h2>
            <p>Verified Builders</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
            <h2 className="text-4xl font-bold text-orange-500">
              1200+
            </h2>
            <p>Orders Delivered</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
            <h2 className="text-4xl font-bold text-orange-500">
              5000+
            </h2>
            <p>Happy Customers</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;