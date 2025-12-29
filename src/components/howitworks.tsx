const steps = [
  {
    step: "01",
    title: "Discover Endless",
    description:
      "Start by exploring Endless and understanding what it offers in one place."
  },
  {
    step: "02",
    title: "Learn & Explore",
    description:
      "Access learning resources, tools, and guides designed for beginners."
  },
  {
    step: "03",
    title: "Build & Create",
    description:
      "Use what you’ve learned to build simple projects and ideas."
  },
  {
    step: "04",
    title: "Grow & Share",
    description:
      "Improve your skills, share your work, and continue growing with Endless."
  }
];

const HowItWorks = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            How Endless Works
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            Endless is designed to guide you step by step — no confusion, no pressure.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-6 text-center hover:shadow-md transition"
            >
              <div className="text-blue-600 text-3xl font-bold">
                {item.step}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
