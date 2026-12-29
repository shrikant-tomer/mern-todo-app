import { useState } from "react";
import api from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CreateTODO = () => {
  const navigate = useNavigate();

  const [todo, setTodo] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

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

    const newTodo = {
      title: todo.title.trim(),
      description: todo.description.trim(),
      dueDate: todo.dueDate,
      complete: false,
    };

    try {
      setLoading(true);

      await api.post("/todos", newTodo);

      toast.success("Todo created successfully!");

      navigate("/all");
    } catch (error) {
      console.error("Create Todo Error:", error);
      toast.error("Unable to create todo. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-12">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-2xl shadow-blue-900/10 backdrop-blur-xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 px-8 py-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl shadow-lg backdrop-blur">
            📝
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-white">
            Create New Task
          </h1>

          <p className="mt-3 text-sm text-blue-100">
            Plan your day, organize your priorities and get things done.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 p-6 sm:p-10"
        >
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-bold text-slate-700"
            >
              Task Title <span className="text-red-500">*</span>
            </label>

            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g. Complete React project"
              value={todo.title}
              onChange={handleChange}
              maxLength={100}
              aria-invalid={Boolean(errors.title)}
              className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-slate-700 outline-none transition duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                errors.title
                  ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.title && (
              <p className="mt-2 text-sm font-medium text-red-500">
                {errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="description"
                className="text-sm font-bold text-slate-700"
              >
                Description <span className="text-red-500">*</span>
              </label>

              <span className="text-xs text-slate-400">
                {todo.description.length}/500
              </span>
            </div>

            <textarea
              id="description"
              name="description"
              rows="4"
              maxLength={500}
              placeholder="Describe what you need to accomplish..."
              value={todo.description}
              onChange={handleChange}
              aria-invalid={Boolean(errors.description)}
              className={`w-full resize-none rounded-xl border bg-slate-50 px-4 py-3.5 text-slate-700 outline-none transition duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                errors.description
                  ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.description && (
              <p className="mt-2 text-sm font-medium text-red-500">
                {errors.description}
              </p>
            )}
          </div>

          {/* Due Date */}
          <div>
            <label
              htmlFor="dueDate"
              className="mb-2 block text-sm font-bold text-slate-700"
            >
              Due Date <span className="text-red-500">*</span>
            </label>

            <input
              id="dueDate"
              type="date"
              name="dueDate"
              min={minDate}
              value={todo.dueDate}
              onChange={handleChange}
              aria-invalid={Boolean(errors.dueDate)}
              className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-slate-700 outline-none transition duration-300 focus:bg-white focus:ring-4 ${
                errors.dueDate
                  ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
              }`}
            />

            {errors.dueDate && (
              <p className="mt-2 text-sm font-medium text-red-500">
                {errors.dueDate}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Task..." : "+ Create Task"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/all")}
              disabled={loading}
              className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-600 transition duration-300 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-60"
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

export default CreateTODO;
