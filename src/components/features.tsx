import { motion } from "framer-motion";

const features = [
  {
    title: "Learn in One Place",
    description:
      "Access learning materials and guidance without jumping between different platforms."
  },
  {
    title: "Build Without Stress",
    description:
      "Create and experiment freely without worrying about complicated setups."
  },
  {
    title: "Beginner-Friendly Tools",
    description:
      "Everything is designed to be easy to understand, even for first-time users."
  },
  {
    title: "All-in-One Platform",
    description:
      "Learn, build, and grow within a single connected environment."
  }
];

const Features = () => {
  return (
    <section className="w-full bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            What You Can Do With Endless
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Endless brings learning and building together in a simple,
            guided, and friendly environment.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                {index + 1}
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-800">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
