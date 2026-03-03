import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router";
import axios from "axios";

const AdminPage = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const api = useMemo(
    () =>
      axios.create({
        baseURL: "http://localhost:3000",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    [token]
  );

  useEffect(() => {
    const loadData = async () => {
      try {
        const [taskRes, userRes] = await Promise.all([
          api.get("/tasks"),
          api.get("/auth/users"),
        ]);
        setTasks(taskRes.data.tasks);
        setUsers(userRes.data.users);
      } catch (error) {
        console.error(error);
        alert("Failed to load admin data");
      }
    };

    loadData();
  }, [api]);

 
  const refreshTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data.tasks);
  };

  const updateTask = async (id, data) => {
    await api.put(`/tasks/${id}`, data);
    refreshTasks();
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await api.delete(`/tasks/${id}`);
    refreshTasks();
  };

  return (
    <div className="min-h-screen bg-[#0B0B1E] p-8 text-white">
      <div className="max-w-6xl mx-auto">

      
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-extrabold">
            Admin <span className="text-purple-400">Dashboard</span>
          </h2>

          <button
            onClick={() => navigate("/admin/create-task")}
            className="
              bg-purple-600 hover:bg-purple-700
              px-6 py-3 rounded-xl
              font-semibold
              shadow-lg transition
            "
          >
            + Create Task
          </button>
        </div>

        <div className="space-y-8">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="
                bg-white/5 backdrop-blur-xl
                border border-white/10
                rounded-2xl p-6
                shadow-[0_20px_40px_rgba(0,0,0,0.5)]
              "
            >
              <h3 className="text-xl font-semibold mb-2">
                {task.title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
                <p>
                  Status:{" "}
                  <span className="text-white font-medium">
                    {task.status}
                  </span>
                </p>
                <p>
                  Priority:{" "}
                  <span className="text-white font-medium">
                    {task.priority}
                  </span>
                </p>
                <p>
                  Assigned To:{" "}
                  <span className="text-white font-medium">
                    {task.assignedTo?.name || "Unassigned"}
                  </span>
                </p>
              </div>

            
              {task.comment ? (
                <div className="mt-4 bg-purple-900/30 border border-purple-400/20 rounded-lg p-4">
                  <p className="text-sm text-purple-300 font-semibold mb-1">
                    💬 User Comment
                  </p>
                  <p className="italic text-gray-200">
                    {task.comment}
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-sm text-gray-400 italic">
                  No comment from user yet
                </p>
              )}

          
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <select
                  value={task.status}
                  onChange={(e) =>
                    updateTask(task._id, { status: e.target.value })
                  }
                  className="bg-black/40 border border-white/10 rounded p-2"
                >
                  <option>Pending</option>
                  <option>Completed</option>
                </select>

                <select
                  value={task.priority}
                  onChange={(e) =>
                    updateTask(task._id, { priority: e.target.value })
                  }
                  className="bg-black/40 border border-white/10 rounded p-2"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>

                <select
                  value={task.assignedTo?._id || ""}
                  onChange={(e) =>
                    updateTask(task._id, {
                      assignedTo: e.target.value || null,
                    })
                  }
                  className="bg-black/40 border border-white/10 rounded p-2"
                >
                  <option value="">Unassigned</option>
                  {users.map((u) => (
                    <option key={u._id} value={u._id}>
                      {u.name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="
                    bg-red-500/80 hover:bg-red-600
                    rounded p-2
                    transition
                  "
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {tasks.length === 0 && (
            <p className="text-center text-gray-400">
              No tasks available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
