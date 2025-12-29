import { motion } from "framer-motion";

const problems = [
  {
    title: "Too Many Tools",
    description:
      "People are forced to jump across many platforms just to learn, build, and create."
  },
  {
    title: "High Learning Curve",
    description:
      "Powerful platforms often feel intimidating and offer little guidance for beginners."
  },
  {
    title: "Constant Switching",
    description:
      "Switching between apps breaks focus and slows down learning and productivity."
  },
  {
    title: "No Clear Starting Point",
    description:
      "New users struggle to know where to begin or what steps to take first."
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 }
};

const Problem = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#050B1A] text-white">

      {/* Ambient glow */}
      <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-indigo-600/20 text-indigo-400 text-sm font-medium">
            The Problem
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Why Endless Exists
          </h2>

          <p className="mt-6 text-gray-300 text-lg">
            Today’s digital and Web3 platforms are powerful — but fragmented and
            difficult to navigate. Endless exists to remove friction and bring
            clarity.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative group"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-emerald-500/30 opacity-0 group-hover:opacity-100 blur-xl transition" />

              {/* Card */}
              <div className="relative h-full rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
                <div className="mb-4 w-10 h-10 rounded-xl bg-indigo-600/30 flex items-center justify-center text-indigo-400 font-bold">
                  {index + 1}
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {problem.title}
                </h3>

                <p className="mt-3 text-sm text-gray-300 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Problem;
