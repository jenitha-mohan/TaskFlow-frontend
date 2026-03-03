import { useEffect, useState, useMemo } from "react";
import axios from "axios";

const MyTask = () => {
  const [tasks, setTasks] = useState([]);
  const [comments, setComments] = useState({});

  const token = localStorage.getItem("token");

  const api = useMemo(
    () =>
      axios.create({
        baseURL: "http://localhost:3000",
        headers: { Authorization: `Bearer ${token}` },
      }),
    [token]
  );

  const loadTasks = async () => {
    const res = await api.get("/tasks/my");
    setTasks(res.data.tasks);

    const initialComments = {};
    res.data.tasks.forEach((t) => {
      initialComments[t._id] = t.comment || "";
    });
    setComments(initialComments);
  };

  useEffect(() => {
     const loadTasks = async () => {
    const res = await api.get("/tasks/my");
    setTasks(res.data.tasks);

    const initialComments = {};
    res.data.tasks.forEach((t) => {
      initialComments[t._id] = t.comment || "";
    });
    setComments(initialComments);
  };
    loadTasks();
  }, [api]);

 
  const updateStatus = async (id, status) => {
    await api.put(`/tasks/${id}`, { status });
    loadTasks();
  };

 
  const saveComment = async (id) => {
    await api.put(`/tasks/${id}`, { comment: comments[id] });
    loadTasks();
  };

  return (
    <div className="min-h-screen bg-[#0B0B1E] p-8 text-white">
      <div className="max-w-4xl mx-auto">

    
        <h2 className="text-3xl font-extrabold mb-10 text-center">
          My <span className="text-purple-400">Tasks</span>
        </h2>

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

              <p className="text-gray-300 mb-3">
                Status:{" "}
                <span className="font-medium text-white">
                  {task.status}
                </span>
              </p>

      
              <select
                value={task.status}
                onChange={(e) =>
                  updateStatus(task._id, e.target.value)
                }
                className="
                  w-full mb-4
                  bg-black/40
                  border border-white/10
                  rounded-lg p-2
                  text-white
                "
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>

            
              <textarea
                placeholder="Write your comment..."
                value={comments[task._id] || ""}
                onChange={(e) =>
                  setComments({
                    ...comments,
                    [task._id]: e.target.value,
                  })
                }
                className="
                  w-full
                  bg-black/40
                  border border-white/10
                  p-3 rounded-lg
                  text-white
                  placeholder-gray-400
                  resize-none
                "
                rows={3}
              />

              <button
                onClick={() => saveComment(task._id)}
                className="
                  mt-3
                  bg-purple-600 hover:bg-purple-700
                  px-5 py-2
                  rounded-xl
                  font-semibold
                  shadow-lg
                  transition
                "
              >
                Save Comment
              </button>

              
              {task.comment ? (
                <div className="mt-4 bg-purple-900/30 border border-purple-400/20 rounded-lg p-3">
                  <p className="text-sm text-purple-300 font-semibold mb-1">
                    💬 Saved Comment
                  </p>
                  <p className="italic text-gray-200">
                    {task.comment}
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-sm text-gray-400 italic">
                  No comment saved yet
                </p>
              )}
            </div>
          ))}

          {tasks.length === 0 && (
            <p className="text-center text-gray-400">
              No tasks assigned yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyTask;
