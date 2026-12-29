import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosInstance";

const HomePage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await api.get("/todos");
        setTodos(response.data);
      } catch (error) {
        console.error("Error fetching todos:", error);
        setError("Unable to load task statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const totalTasks = todos.length;

  const completedTasks = todos.filter((todo) => todo.complete === true).length;

  const pendingTasks = totalTasks - completedTasks;

  const completionPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const stats = [
    {
      title: "Total Tasks",
      count: totalTasks,
      icon: "📋",
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Completed",
      count: completedTasks,
      icon: "✅",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Pending",
      count: pendingTasks,
      icon: "⏳",
      color: "from-orange-500 to-red-500",
    },
  ];

  const features = [
    {
      icon: "📝",
      number: "01",
      title: "Create Tasks",
      description:
        "Plan your day and capture every important task in one place.",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: "✏️",
      number: "02",
      title: "Edit Tasks",
      description: "Make changes to your tasks whenever your plans change.",
      color: "from-violet-500 to-purple-600",
    },
    {
      icon: "✓",
      number: "03",
      title: "Track Progress",
      description: "Stay focused and keep track of your daily accomplishments.",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: "🗑️",
      number: "04",
      title: "Manage Tasks",
      description: "Keep your task list clean by removing unnecessary tasks.",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <main className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-12 sm:px-6">
      <div className="relative mx-auto max-w-7xl">
        {/* Hero Section */}
        <section className="rounded-[2rem] border border-white/70 bg-white/80 px-6 py-16 text-center shadow-xl backdrop-blur-xl sm:px-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Your productivity starts here
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl lg:text-6xl">
            Take Control of
            <span className="mt-2 block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Your Daily Tasks
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Organize your work, manage your priorities, and turn your daily
            goals into achievements with your personal productivity companion.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/create"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              + Create New Task →
            </Link>

            <Link
              to="/all"
              className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600"
            >
              View All Tasks →
            </Link>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Your Overview
            </h2>
            <p className="mt-2 text-slate-500">
              Here's how your productivity is looking.
            </p>
          </div>

          {loading ? (
            <div className="rounded-2xl bg-white/80 p-8 text-center text-slate-600 shadow-lg">
              Loading your statistics...
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600">
              {error}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="group rounded-2xl border border-white/80 bg-white/90 p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-4xl font-extrabold text-slate-900">
                        {stat.count}
                      </h3>
                    </div>

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} text-2xl shadow-lg transition duration-300 group-hover:scale-110`}
                    >
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Productivity Progress */}
        <section className="mt-8 rounded-2xl border border-white/80 bg-white/90 p-6 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Your Completion Progress
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Keep going! Every completed task counts.
              </p>
            </div>

            <span className="text-3xl font-extrabold text-blue-600">
              {completionPercentage}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-6 h-4 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-700 ease-out"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>

          <div className="mt-4 flex justify-between text-sm">
            <span className="font-medium text-slate-500">
              {completedTasks} of {totalTasks} tasks completed
            </span>

            <span className="font-semibold text-emerald-600">
              {completionPercentage === 100 && totalTasks > 0
                ? "All Done! 🎉"
                : completionPercentage >= 50
                  ? "Great Progress! 💪"
                  : "Keep Going! 🚀"}
            </span>
          </div>
        </section>

        {/* Features Section */}
        <section className="mt-16">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Everything you need
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Manage Your Tasks Smarter
            </h2>

            <p className="mt-3 text-slate-600">
              Simple tools to help you organize your day and accomplish more.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group rounded-2xl border border-white/80 bg-white/80 p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-2xl font-bold text-white shadow-lg transition duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    {feature.icon}
                  </div>

                  <span className="text-sm font-bold text-slate-300">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Motivation Section */}
        <section className="mt-16 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 px-6 py-12 text-center shadow-xl sm:px-12">
          <div className="text-4xl">💡</div>

          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            A Little Progress Each Day
          </h2>

          <p className="mt-5 text-lg italic leading-8 text-blue-100">
            "Success is the sum of small efforts repeated day in and day out."
          </p>

          <p className="mt-4 text-sm font-semibold text-blue-300">
            — Robert Collier
          </p>
        </section>
      </div>
    </main>
  );
};

export default HomePage;
