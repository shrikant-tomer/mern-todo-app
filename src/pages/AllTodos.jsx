import api from "../api/axiosInstance";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllTodos = () => {
  const [allTodos, setAllTodos] = useState([]);
  const [loading, setLoading] = useState(true);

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
          alert("Unable to fetch todos ❌");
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

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this todo?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/todos/${id}`);

      setAllTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error(error);
      alert("Unable to delete ❌");
    }
  };

  const handleChecked = async (todo) => {
    try {
      await api.patch(`/todos/${todo._id}`, {
        complete: !todo.complete,
      });

      setAllTodos((prev) =>
        prev.map((item) =>
          item._id === todo._id ? { ...item, complete: !item.complete } : item,
        ),
      );
    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-linear-to-br from-slate-100 via-blue-100 to-indigo-200 px-6 py-10">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/30 bg-white/80 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800">All Todos</h1>
            <p className="mt-2 text-slate-500">
              Manage all your daily tasks efficiently
            </p>
          </div>

          <Link
            to="/create"
            className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            + Create Todo
          </Link>
        </div>

        {loading ? (
          <div className="py-20 text-center text-xl font-semibold text-slate-500">
            Loading Todos...
          </div>
        ) : allTodos.length === 0 ? (
          <div className="rounded-2xl bg-white p-16 text-center shadow-lg">
            <h2 className="text-5xl">📋</h2>
            <p className="mt-4 text-2xl font-semibold text-slate-700">
              No Todos Found
            </p>
            <p className="mt-2 text-slate-500">
              Create your first task to get started.
            </p>

            <Link
              to="/create"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Create Todo
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl shadow-xl">
            <table className="w-full overflow-hidden rounded-2xl">
              <thead className="bg-linear-to-r from-slate-900 to-blue-900 text-white">
                <tr>
                  <th className="px-5 py-4 text-center">S.No.</th>
                  <th className="px-5 py-4 text-left">Title</th>
                  <th className="px-5 py-4 text-left">Description</th>
                  <th className="px-5 py-4 text-center">Due Date</th>
                  <th className="px-5 py-4 text-center">Status</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="bg-white">
                {allTodos.map((todo, index) => (
                  <tr
                    key={todo._id}
                    className="border-b border-slate-200 transition duration-300 hover:bg-blue-50"
                  >
                    <td className="px-5 py-5 text-center font-semibold">
                      {index + 1}
                    </td>

                    <td className="px-5 py-5 font-semibold text-slate-800">
                      {todo.title}
                    </td>

                    <td className="max-w-sm px-5 py-5 text-slate-600">
                      {todo.description}
                    </td>

                    <td className="px-5 py-5 text-center">{todo.dueDate}</td>

                    <td className="px-5 py-5">
                      <div className="flex items-center justify-center gap-3">
                        <input
                          type="checkbox"
                          checked={todo.complete}
                          onChange={() => handleChecked(todo)}
                          className="h-5 w-5 cursor-pointer accent-blue-600"
                        />

                        <span
                          className={`rounded-full px-4 py-1 text-sm font-semibold ${
                            todo.complete
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {todo.complete ? "Completed" : "Pending"}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex justify-center gap-3">
                        <Link
                          to={`/edit/${todo._id}`}
                          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition duration-300 hover:bg-blue-700 hover:shadow-md"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => handleDelete(todo._id)}
                          className="rounded-lg bg-red-500 px-4 py-2 font-medium text-white transition duration-300 hover:bg-red-600 hover:shadow-md"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllTodos;
