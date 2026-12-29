import api from "../api/axiosInstance";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const AllTodos = () => {
  const [allTodos, setAllTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const controller = new AbortController();

    api
      .get("/todos", {
        signal: controller.signal,
      })
      .then(({ data }) => {
        setAllTodos(data);
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error(error);
          toast.error("Unable to load tasks. Please try again.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  const handleDelete = (id) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="font-semibold text-slate-200">
            Are you sure you want to delete this task?
          </p>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              onClick={async () => {
                toast.dismiss(t.id);

                try {
                  await api.delete(`/todos/${id}`);

                  setAllTodos((prev) => prev.filter((todo) => todo._id !== id));

                  toast.success("Todo deleted successfully!");
                } catch (error) {
                  console.error("Delete Todo Error:", error);
                  toast.error("Unable to delete todo. Please try again.");
                }
              }}
              className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        position: "top-center",
      },
    );
  };

  const handleChecked = async (todo) => {
    try {
      const updatedStatus = !todo.complete;

      await api.patch(`/todos/${todo._id}`, {
        complete: updatedStatus,
      });

      setAllTodos((prev) =>
        prev.map((item) =>
          item._id === todo._id ? { ...item, complete: updatedStatus } : item,
        ),
      );

      toast.success(
        updatedStatus ? "Task marked as completed!" : "Task marked as pending!",
      );
    } catch (error) {
      console.error("Update Todo Error:", error);
      toast.error("Unable to update task. Please try again.");
    }
  };

  // Search and filter todos
  const filteredTodos = useMemo(() => {
    return allTodos.filter((todo) => {
      const matchesSearch =
        todo.title.toLowerCase().includes(search.toLowerCase()) ||
        (todo.description || "").toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Completed" && todo.complete) ||
        (filter === "Pending" && !todo.complete);

      return matchesSearch && matchesFilter;
    });
  }, [allTodos, search, filter]);

  const totalTasks = allTodos.length;

  const completedTasks = allTodos.filter((todo) => todo.complete).length;

  const pendingTasks = totalTasks - completedTasks;

  const filters = ["All", "Pending", "Completed"];

  const getDueDateInfo = (todo) => {
    if (!todo.dueDate) {
      return {
        label: "No due date",
        color: "text-slate-500",
        bg: "bg-slate-100",
      };
    }

    const dueDate = todo.dueDate.split("T")[0];

    const today = new Date();
    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    if (todo.complete) {
      return {
        label: "Completed",
        color: "text-green-700",
        bg: "bg-green-100",
      };
    }

    if (dueDate < todayString) {
      return {
        label: "Overdue",
        color: "text-red-700",
        bg: "bg-red-100",
      };
    }

    if (dueDate === todayString) {
      return {
        label: "Due Today",
        color: "text-orange-700",
        bg: "bg-orange-100",
      };
    }

    return {
      label: "Upcoming",
      color: "text-blue-700",
      bg: "bg-blue-100",
    };
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <section className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Stay Organized
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              My Tasks
            </h1>

            <p className="mt-2 text-slate-500">
              Manage all your daily tasks in one place.
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xl">+</span>
            Create New Task
          </Link>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">Total Tasks</p>

            <h2 className="mt-2 text-3xl font-extrabold text-blue-600">
              {totalTasks}
            </h2>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">Completed</p>

            <h2 className="mt-2 text-3xl font-extrabold text-green-600">
              {completedTasks}
            </h2>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">Pending</p>

            <h2 className="mt-2 text-3xl font-extrabold text-orange-500">
              {pendingTasks}
            </h2>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="mb-8 rounded-2xl border border-white bg-white/90 p-5 shadow-lg">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative w-full lg:max-w-md">
              <label htmlFor="searchTasks" className="sr-only">
                Search tasks
              </label>

              <span className="absolute top-1/2 left-4 -translate-y-1/2 text-lg text-slate-400">
                🔍
              </span>

              <input
                id="searchTasks"
                name="searchTasks"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-4 pl-12 text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition duration-300 ${
                    filter === item
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Task Cards */}
        {loading ? (
          <div className="rounded-2xl bg-white p-16 text-center text-lg font-semibold text-slate-500 shadow-lg">
            Loading your tasks...
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="rounded-2xl border border-white bg-white/90 p-12 text-center shadow-lg">
            <div className="text-6xl">
              {allTodos.length === 0 ? "📋" : "🔎"}
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-800">
              {allTodos.length === 0 ? "No Tasks Yet" : "No Matching Tasks"}
            </h2>

            <p className="mt-3 text-slate-500">
              {allTodos.length === 0
                ? "Create your first task and start organizing your day."
                : "Try changing your search or filter."}
            </p>

            {allTodos.length === 0 && (
              <Link
                to="/create"
                className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                + Create Your First Task
              </Link>
            )}
          </div>
        ) : (
          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTodos.map((todo, index) => (
              <article
                key={todo._id}
                className="group rounded-2xl border border-white bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Task
                      </p>

                      <h2 className="mt-1 line-clamp-2 text-lg font-bold text-slate-800">
                        {todo.title}
                      </h2>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                      todo.complete
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {todo.complete ? "Completed" : "Pending"}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 min-h-12 text-sm leading-6 text-slate-500">
                  {todo.description || "No description provided."}
                </p>

                {/* Due Date */}

                {/* Smart Due Date */}
                <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📅</span>

                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          Due Date
                        </p>

                        <p className="mt-0.5 text-sm font-semibold text-slate-700">
                          {todo.dueDate
                            ? new Date(
                                `${todo.dueDate.split("T")[0]}T00:00:00`,
                              ).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "Not specified"}
                        </p>
                      </div>
                    </div>

                    {(() => {
                      const dueInfo = getDueDateInfo(todo);

                      return (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${dueInfo.bg} ${dueInfo.color}`}
                        >
                          {dueInfo.label}
                        </span>
                      );
                    })()}
                  </div>
                </div>

                {/* Completion Checkbox */}
                <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-3 transition hover:bg-blue-50">
                  <input
                    type="checkbox"
                    checked={todo.complete}
                    onChange={() => handleChecked(todo)}
                    className="h-5 w-5 cursor-pointer accent-blue-600"
                  />

                  <span className="text-sm font-semibold text-slate-600">
                    {todo.complete ? "Mark as pending" : "Mark as completed"}
                  </span>
                </label>

                {/* Actions */}
                <div className="mt-5 flex gap-3 border-t border-slate-100 pt-5">
                  <Link
                    to={`/edit/${todo._id}`}
                    className="flex-1 rounded-xl bg-blue-50 px-4 py-2.5 text-center text-sm font-bold text-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white"
                  >
                    ✏️ Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(todo._id)}
                    className="flex-1 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition duration-300 hover:bg-red-500 hover:text-white"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Footer Count */}
        {!loading && allTodos.length > 0 && (
          <p className="mt-8 text-center text-sm font-medium text-slate-500">
            Showing {filteredTodos.length} of {totalTasks} tasks
          </p>
        )}
      </div>
    </main>
  );
};

export default AllTodos;
