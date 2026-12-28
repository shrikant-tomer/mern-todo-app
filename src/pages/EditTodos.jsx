import api from "../api/axiosInstance";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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

  useEffect(() => {
    const getTodo = async () => {
      try {
        const { data } = await api.get(`/todos/${id}`);

        setTodo({
          title: data.title,
          description: data.description,
          dueDate: data.dueDate,
        });
      } catch (error) {
        console.error("Fetch Todo Error:", error);
        alert("Unable to fetch todo ❌");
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!todo.title.trim() || !todo.description.trim() || !todo.dueDate) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setUpdating(true);

      await api.patch(`/todos/${id}`, {
        title: todo.title.trim(),
        description: todo.description.trim(),
        dueDate: todo.dueDate,
      });

      alert("Todo Updated Successfully ✅");
      navigate("/all");
    } catch (error) {
      console.error("Update Todo Error:", error);
      alert("Unable to update todo ❌");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-linear-to-br from-slate-100 via-blue-100 to-indigo-200">
        <h1 className="text-2xl font-semibold text-slate-700">
          Loading Todo...
        </h1>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-linear-to-br from-slate-100 via-blue-100 to-indigo-200 px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/30 bg-white/80 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-800">Edit Todo</h1>

          <p className="mt-2 text-sm text-slate-500">
            Update your task details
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
              placeholder="Write task description..."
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
            disabled={updating}
            className="w-full rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {updating ? "Updating..." : "Update Todo"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditTodos;
