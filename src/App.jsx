import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(-1);

  useEffect(() => {
    const raw = localStorage.getItem("tasks");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setTasks(Array.isArray(parsed) ? parsed : []);
      } catch {
        setTasks([]);
      }
    }
  }, []);

  const saveToStorage = (list) => {
    localStorage.setItem("tasks", JSON.stringify(list));
  };

  const resetForm = () => {
    setTitle("");
    setDueDate("");
    setDetails("");
    setEditingIndex(-1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // require a title

    const task = { id: Date.now(), title: title.trim(), dueDate, details };

    let next;
    if (editingIndex >= 0) {
      // update existing
      next = tasks.slice();
      next[editingIndex] = { ...next[editingIndex], ...task, id: next[editingIndex].id };
    } else {
      // add new
      next = [...tasks, task];
    }

    setTasks(next);
    saveToStorage(next);
    resetForm();
  };

  const handleEdit = (index) => {
    const t = tasks[index];
    setTitle(t.title);
    setDueDate(t.dueDate || "");
    setDetails(t.details || "");
    setEditingIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (index) => {
    const next = tasks.slice();
    next.splice(index, 1);
    setTasks(next);
    saveToStorage(next);
    // if deleting the item being edited, reset form
    if (editingIndex === index) resetForm();
  };

  const handleCancelEdit = () => resetForm();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-12">
      <header className="mb-6 text-center">
        <div className="text-4xl">📝</div>
        <h1 className="text-2xl font-semibold text-gray-800">Task Manager</h1>
      </header>

      <div className="w-full max-w-md">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6 mb-6"
        >
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <textarea
            placeholder="Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 h-28 mb-4 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-amber-400 hover:bg-amber-500 text-white font-medium py-2 rounded-lg transition-colors"
            >
              {editingIndex >= 0 ? "Update Task" : "Add Task"}
            </button>

            {editingIndex >= 0 && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Saved Tasks</h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">No tasks saved.</p>
          ) : (
            tasks.map((t, i) => (
              <div
                key={t.id}
                className="border border-gray-300 rounded-lg p-4 mb-3 bg-white flex justify-between items-start"
              >
                <div>
                  <div className="font-semibold text-gray-800">{t.title}</div>
                  {t.dueDate && (
                    <div className="text-sm text-gray-600">Due: {t.dueDate}</div>
                  )}
                  {t.details && <div className="text-sm text-gray-600">{t.details}</div>}
                </div>

                <div className="flex flex-col items-end ml-4">
                  <button
                    onClick={() => handleEdit(i)}
                    className="text-sm text-blue-600 hover:underline mb-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(i)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
