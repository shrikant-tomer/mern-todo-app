import { useState } from "react";
import api from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const CreateTODO = () => {
  const navigate = useNavigate();

  const [todo, setTodo] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setTodo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!todo.title.trim() || !todo.description.trim() || !todo.dueDate) {
      alert("Please fill all fields.");
      return;
    }

    const newTodo = {
      title: todo.title.trim(),
      description: todo.description.trim(),
      dueDate: todo.dueDate,
      complete: false,
    };

    try {
      setLoading(true);

      await api.post("/todos", newTodo);

      alert("Todo Created Successfully ✅");

      setTodo({
        title: "",
        description: "",
        dueDate: "",
      });

      navigate("/all");
    } catch (error) {
      console.error("Create Todo Error:", error);
      alert("Unable to create todo ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-linear-to-br from-slate-100 via-blue-100 to-indigo-200 px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/30 bg-white/80 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-800">Create Todo</h1>
          <p className="mt-2 text-sm text-slate-500">
            Stay organized and boost your productivity 🚀
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter title..."
              value={todo.title}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 shadow-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Description
            </label>

            <textarea
              name="description"
              rows="3"
              placeholder="Write title description..."
              value={todo.description}
              onChange={handleChange}
              className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 shadow-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={todo.dueDate}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Todo"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTODO;
