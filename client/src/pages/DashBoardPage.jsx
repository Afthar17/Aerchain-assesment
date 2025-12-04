import { useState, useEffect } from "react";
import TodoCard from "../components/TodoCard";
import TodoFormOverlay from "../components/TodoFormOverlay";
import { useTodoStore } from "../store/useTodoStore";
import { PlusIcon, Search } from "lucide-react";

const DashBoardPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const {
    todos,
    loading,
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    searchTodos,
    filterTodos,
  } = useTodoStore();

  useEffect(() => {
    getTodos();
  }, [getTodos]);

  const handleFormSubmit = async (formValues) => {
    if (selectedTodo) {
      await updateTodo(selectedTodo._id, formValues);
    } else {
      await createTodo(formValues);
    }

    setIsFormOpen(false);
    setSelectedTodo(null);
    getTodos();
  };

  return (
    <div className="flex-1 mt-12">
      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
        {/* HEADER */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Your Tasks
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Stay organized. Stay consistent.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedTodo(null);
              setIsFormOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 
                       text-sm font-medium text-white shadow-md 
                       hover:bg-blue-700 active:scale-95 transition"
          >
            <PlusIcon size={18} />
            Add Task
          </button>
        </div>

        {/* SEARCH + FILTERS */}
        <div className="mb-8 rounded-2xl bg-white/80 backdrop-blur p-4 shadow-sm border border-slate-100">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[260px]">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={16}
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && searchTodos(search)}
                placeholder="Search tasks..."
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-2.5 text-sm 
                           shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            <button
              onClick={() => search.trim() && searchTodos(search)}
              className="rounded-xl bg-blue-600 text-white px-4 py-2.5 text-sm shadow hover:bg-blue-700"
            >
              Search
            </button>

            {/* Priority filter */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm"
            >
              <option value="">Priority</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm"
            >
              <option value="">Status</option>
              <option value="TODO">Todo</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>

            <button
              onClick={() => filterTodos(priorityFilter, statusFilter)}
              className="rounded-xl bg-blue-600 text-white px-4 py-2.5 text-sm shadow hover:bg-blue-700"
            >
              Apply
            </button>
          </div>
        </div>

        {/* TODO GRID */}
        {loading ? (
          <p className="text-center text-slate-600 mt-6">Loading...</p>
        ) : todos?.length === 0 ? (
          <p className="text-center text-slate-500 mt-10">No tasks yet.</p>
        ) : (
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {todos.map((todo) => (
              <TodoCard
                key={todo._id}
                todo={todo}
                onClick={() => {
                  setSelectedTodo(todo);
                  setIsFormOpen(true);
                }}
                onDelete={() => deleteTodo(todo._id)}
              />
            ))}
          </section>
        )}
      </div>

      {isFormOpen && (
        <TodoFormOverlay
          todo={selectedTodo}
          onClose={() => {
            setIsFormOpen(false);
            setSelectedTodo(null);
          }}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  );
};

export default DashBoardPage;
