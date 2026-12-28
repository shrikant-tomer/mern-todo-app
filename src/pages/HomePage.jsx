import { Link } from "react-router-dom";

const HomePage = () => {
  const features = [
    {
      icon: "📝",
      title: "Create Tasks",
      description: "Create and organize your daily tasks effortlessly.",
    },
    {
      icon: "✏️",
      title: "Edit Tasks",
      description: "Update your tasks whenever your plans change.",
    },
    {
      icon: "✅",
      title: "Track Progress",
      description: "Mark tasks as completed and stay productive.",
    },
    {
      icon: "🗑️",
      title: "Delete Tasks",
      description: "Remove unwanted tasks with a single click.",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-linear-to-br from-slate-100 via-blue-100 to-indigo-200 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="rounded-3xl border border-white/30 bg-white/80 px-8 py-16 text-center shadow-2xl backdrop-blur-xl">
          <h1 className="text-5xl font-extrabold text-slate-800">
            📝 Todo Manager
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Organize your daily tasks, stay productive, and accomplish more
            every day with a clean and modern Todo Management App.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              to="/create"
              className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              Create Todo
            </Link>

            <Link
              to="/all"
              className="rounded-xl border-2 border-blue-600 bg-white px-8 py-3 text-lg font-semibold text-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white"
            >
              View Todos
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/30 bg-white/80 p-6 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-5xl">{feature.icon}</div>

              <h2 className="mt-5 text-xl font-bold text-slate-800">
                {feature.title}
              </h2>

              <p className="mt-3 text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-12 rounded-2xl bg-white/70 p-8 text-center shadow-xl backdrop-blur-xl">
          <h2 className="text-2xl font-bold text-slate-800">
            💡 Daily Motivation
          </h2>

          <p className="mt-4 text-lg italic text-slate-600">
            "Success is the sum of small efforts repeated day in and day out."
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
