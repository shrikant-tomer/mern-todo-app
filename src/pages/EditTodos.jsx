import api from "../api/axiosInstance";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const EditTodos = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [todo, setTodo] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [errors, setErrors] = useState({});

  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  useEffect(() => {
    const getTodo = async () => {
      try {
        const { data } = await api.get(`/todos/${id}`);

        setTodo({
          title: data.title || "",
          description: data.description || "",
          dueDate: data.dueDate ? data.dueDate.split("T")[0] : "",
        });
      } catch (error) {
        console.error("Fetch Todo Error:", error);
        toast.error("Unable to fetch todo. Please try again.");
        navigate("/all");
      } finally {
        setLoading(false);
      }
    };

    getTodo();
  }, [id, navigate]);

  const handleChange = ({ target: { name, value } }) => {
    setTodo((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!todo.title.trim()) {
      newErrors.title = "Task title is required.";
    }

    if (!todo.description.trim()) {
      newErrors.description = "Description is required.";
    }

    if (!todo.dueDate) {
      newErrors.dueDate = "Please select a due date.";
    } else if (todo.dueDate < minDate) {
      newErrors.dueDate = "Due date cannot be in the past.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setUpdating(true);

      await api.patch(`/todos/${id}`, {
        title: todo.title.trim(),
        description: todo.description.trim(),
        dueDate: todo.dueDate,
      });

      toast.success("Todo updated successfully!");
      navigate("/all");
    } catch (error) {
      console.error("Update Todo Error:", error);
      toast.error("Unable to update todo. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
          <p className="mt-4 text-lg font-semibold text-slate-700">
            Loading your task...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-12">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-2xl shadow-blue-900/10 backdrop-blur-xl">
        <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 px-8 py-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl shadow-lg backdrop-blur">
            ✏️
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-white">
            Edit Your Task
          </h1>

          <p className="mt-3 text-sm text-blue-100">
            Make changes to your task and keep moving forward.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 p-6 sm:p-10"
        >
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Task Title *
            </label>

            <input
              id="title"
              type="text"
              name="title"
              maxLength={100}
              placeholder="What needs to be done?"
              value={todo.title}
              onChange={handleChange}
              aria-invalid={!!errors.title}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:ring-4 ${
                errors.title
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            <div className="mt-2 flex items-center justify-between">
              {errors.title ? (
                <p className="text-sm text-red-600">{errors.title}</p>
              ) : (
                <p className="text-xs text-slate-400">
                  Give your task a clear title.
                </p>
              )}

              <span className="text-xs text-slate-400">
                {todo.title.length}/100
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Description *
            </label>

            <textarea
              id="description"
              name="description"
              rows={4}
              maxLength={500}
              placeholder="Add details about your task..."
              value={todo.description}
              onChange={handleChange}
              aria-invalid={!!errors.description}
              className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:ring-4 ${
                errors.description
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            <div className="mt-2 flex items-center justify-between">
              {errors.description ? (
                <p className="text-sm text-red-600">{errors.description}</p>
              ) : (
                <p className="text-xs text-slate-400">
                  Add useful details to remember.
                </p>
              )}

              <span className="text-xs text-slate-400">
                {todo.description.length}/500
              </span>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label
              htmlFor="dueDate"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Due Date *
            </label>

            <input
              id="dueDate"
              type="date"
              name="dueDate"
              min={minDate}
              value={todo.dueDate}
              onChange={handleChange}
              aria-invalid={!!errors.dueDate}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-slate-700 outline-none transition-all focus:ring-4 ${
                errors.dueDate
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.dueDate && (
              <p className="mt-2 text-sm text-red-600">{errors.dueDate}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="submit"
              disabled={updating}
              className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updating ? "Updating..." : "✓ Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/all")}
              disabled={updating}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-60"
            >
              Cancel
            </button>
          </div>

          <p className="text-center text-xs text-slate-400">
            * All fields are required.
          </p>
        </form>
      </div>
    </main>
  );
};

export default EditTodos;
