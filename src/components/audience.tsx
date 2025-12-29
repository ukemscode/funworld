const audiences = [
  {
    title: "Students & Learners",
    description:
      "People who want to learn new digital skills in a simple and friendly way."
  },
  {
    title: "Creators & Builders",
    description:
      "Anyone who wants to turn ideas into real projects without unnecessary complexity."
  },
  {
    title: "Beginners in Tech",
    description:
      "New users who want a clear starting point and guided learning experience."
  },
  {
    title: "Curious Minds",
    description:
      "People who enjoy exploring, experimenting, and learning new things."
  }
];

const Audience = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Who Endless Is For
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            Endless is built for anyone who wants to learn, build, and grow —
            regardless of experience level.
          </p>
        </div>

        {/* Audience Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Audience;
