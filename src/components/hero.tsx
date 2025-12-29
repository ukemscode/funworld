import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#050B1A] text-white">
      
      {/* Animated gradient glow */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-emerald-500/30 rounded-full blur-[120px] animate-pulse" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* LEFT — TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-indigo-600/20 text-indigo-400 text-sm font-medium mb-6">
            Web3 • Crypto • Decentralized Learning
          </span>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-tight">
            Learn & Build on  
            <span className="block bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Endless Web3
            </span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg max-w-xl mx-auto lg:mx-0">
            Endless is a decentralized platform that empowers people to learn,
            build, and explore Web3, crypto, and digital systems — without
            overwhelming complexity.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:bg-indigo-700 transition"
            >
              Start Learning
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.endless.link/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-xl border border-white/20 bg-white/5 backdrop-blur text-gray-200 font-medium hover:bg-white/10 transition"
            >
              Visit Endless
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT — WEB3 VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          {/* Glass container */}
          <div className="relative w-full max-w-md aspect-square rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">

            {/* Floating crypto cards */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-8 left-8 w-28 h-16 rounded-xl bg-indigo-500/20 border border-indigo-400/30"
            />

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 7, repeat: Infinity }}
              className="absolute bottom-10 right-8 w-36 h-20 rounded-2xl bg-emerald-500/20 border border-emerald-400/30"
            />

            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 w-44 h-28 rounded-2xl bg-indigo-600/30 border border-indigo-400/40 -translate-x-1/2 -translate-y-1/2"
            />

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center shadow-[0_0_40px_rgba(52,211,153,0.6)]">
                <span className="text-xl font-bold">∞</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
