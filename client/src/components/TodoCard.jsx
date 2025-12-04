import { Trash2 } from "lucide-react";

const priorityColors = {
  HIGH: "bg-red-100 text-red-700",
  MEDIUM: "bg-amber-100 text-amber-700",
  LOW: "bg-emerald-100 text-emerald-700",
};

const statusColors = {
  TODO: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-emerald-100 text-emerald-700",
};

const TodoCard = ({ todo, onClick, onDelete }) => {
  return (
    <article
      onClick={onClick}
      className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white 
                 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition cursor-pointer"
    >
      {/* DELETE */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="absolute top-3 right-3 rounded-full p-1.5 text-slate-400 
                   hover:bg-red-50 hover:text-red-600 transition"
      >
        <Trash2 size={16} />
      </button>

      <div className="flex justify-between mb-2 pr-6">
        <h2 className="text-sm font-semibold text-slate-900">{todo.title}</h2>
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium 
                     ${priorityColors[todo.priority]}`}
        >
          {todo.priority}
        </span>
      </div>

      <p className="text-xs text-slate-600 line-clamp-3">{todo.description}</p>

      <div className="mt-auto flex justify-between pt-3 text-[11px]">
        <span
          className={`px-2.5 py-0.5 rounded-full ${statusColors[todo.status]}`}
        >
          {todo.status}
        </span>
      </div>
    </article>
  );
};

export default TodoCard;
