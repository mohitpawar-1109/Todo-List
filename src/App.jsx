import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./index.css";
import { toast, ToastContainer, Bounce } from "react-toastify";

function App() {
  const [todo, settodo] = useState("");
  const [todos, settodos] = useState([]);

  const STORAGE_KEY = "todos"; // single source of truth for the key

  // --- Load on mount (safe parse)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        console.log("No saved todos found in localStorage.");
        return;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        settodos(parsed);
        console.log("Loaded todos from localStorage:", parsed);
      } else {
        console.warn("Saved todos is not an array, ignoring:", parsed);
      }
    } catch (err) {
      console.error("Failed to load todos from localStorage:", err);
    }
  }, []);


  // --- Persist whenever todos change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
      console.log("Saved todos to localStorage:", todos);
    } catch (err) {
      console.error("Failed to save todos to localStorage:", err);
    }
  }, [todos]);

  // --- Add
  const handleAdd = () => {
    if (todo.length === 0) {
      toast.error("Please enter a todo item.");
    }
    const text = todo?.trim();
    if (!text) return;
    const newItem = { id: uuidv4(), todo: text, completed: false };
    toast.success("Todo added successfully!");
    // functional update avoids stale closures
    settodos((prev) => [...prev, newItem]);
    settodo("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleAdd();
    }
  }

  // --- Edit
  const handleEdit = (id) => {
    const currentTodo = todos.find((item) => item.id === id);
    const newText = prompt("Enter updated todo", currentTodo.todo);
    if (newText == null) return; // cancelled
    settodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, todo: newText } : item))
    );
  };

  // --- Delete
  const handleDelete = (id) => {
    confirm("Are you sure you want to delete this todo?") &&
      settodos((prev) => prev.filter((item) => item.id !== id));
    toast.success("Todo deleted successfully!");
  };

  // --- Toggle completed
 
  const handleCheckbox = (e) => {
    const id = e.target.name;
    settodos((prev) =>
      prev.map((item) =>{
        if(item.id === id){
        var updated =  { ...item, completed : !item.completed}
        }

        if(updated.completed){
          toast.success("Task marked as completed!")

        }
        return updated

      }
     
  ),
  
  
  
)
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div className="container bg-white m-auto mt-10 h-[80vh] rounded-4xl overflow-y-auto">
        <div className="card flex justify-center">
          <input onKeyDown={handleKeyDown}
            type="text"
            onChange={(e) => settodo(e.target.value)}
            value={todo}
            placeholder="Enter Todo"
            className="bg-gray-200 w-2xs my-1.5 p-1 rounded-2xl"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-400 m-2.5 py-2 px-3 rounded-2xl"
          >
            Add
          </button>
        </div>

        <div className="list mx-3.5">
          <h1 className="font-bold text-3xl">Your Todos</h1>
        </div>

        {todos.length === 0 && (
          <div className="text-center mt-10 font-semibold text-xl">
            No Todos Added
          </div>
        )}

        {todos.map((item) => (
          <div
            key={item.id}
            className="todo flex justify-between my-2.5 mx-2 min-w-[80vw] p-5 bg-gray-200 rounded-lg "
          >
            <div className="flex gap-2.5">
              <input 
              
                name={item.id}
                onChange={handleCheckbox}
                type="checkbox"
                checked={item.completed}
              />
              <div className={item.completed ? "line-through" : ""}>
                {item.todo}
              </div>
            </div>

            <div>
              <button
                onClick={() => handleEdit(item.id)}
                className="bg-blue-400 rounded-lg px-2 mx-1.5"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-blue-400 rounded-lg px-2 mx-1.5"
              >
                Delete
              </button>

            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App