import { useState, useEffect } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { parseVoiceTranscript } from "../utils/voiceParser";
import {
  X,
  Mic,
  MicOff,
  Wand2,
  CalendarDays,
  Flag,
  ListTodo,
} from "lucide-react";

const TodoFormOverlay = ({ todo, onClose, onSubmit }) => {
  const isEdit = !!todo;

  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    status: "TODO",
    dueDate: "",
  });

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (todo) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormValues({
        title: todo.title || "",
        description: todo.description || "",
        priority: todo.priority || "MEDIUM",
        status: todo.status || "TODO",
        dueDate: todo.dueDate?.slice(0, 10) || "",
      });
    }
  }, [todo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formValues);
  };

  const handleStartVoice = () => {
    resetTranscript();
    SpeechRecognition.startListening({
      continuous: false,
      language: "en-US",
    });
  };

  const handleStopVoice = () => {
    SpeechRecognition.stopListening();
  };

  const handleApplyVoice = () => {
    if (!transcript.trim()) return;
    const parsed = parseVoiceTranscript(transcript);

    setFormValues((prev) => ({
      ...prev,
      title: parsed.title || prev.title,
      description: parsed.description || prev.description,
      priority: parsed.priority || prev.priority,
      status: parsed.status || prev.status,
      dueDate: parsed.dueDate ? parsed.dueDate.slice(0, 10) : prev.dueDate,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white/95 shadow-2xl border border-slate-100 p-6 sm:p-7">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
              <ListTodo size={18} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {isEdit ? "Update Todo" : "Create Todo"}
              </h2>
              <p className="text-xs text-slate-500">
                {isEdit
                  ? "Edit the fields below to update your task."
                  : "Use voice or typing to quickly add a new task."}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Voice section */}
        {browserSupportsSpeechRecognition ? (
          <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                <Mic size={14} className="text-slate-500" />
                Voice Input
              </span>
              <button
                type="button"
                onClick={listening ? handleStopVoice : handleStartVoice}
                className={`inline-flex items-center gap-1.5 text-xs rounded-full px-3 py-1 font-medium transition ${
                  listening
                    ? "bg-red-100 text-red-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {listening ? (
                  <>
                    <MicOff size={14} />
                    Stop Listening
                  </>
                ) : (
                  <>
                    <Mic size={14} />
                    Start Listening
                  </>
                )}
              </button>
            </div>

            <textarea
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
              rows={2}
              value={transcript}
              readOnly
              placeholder='Example: "Create a high priority task to review the PR by tomorrow evening."'
            />

            <div className="mt-2 flex justify-between items-center">
              <p className="text-[10px] text-slate-400">
                We parse the transcript into title, priority, status and due
                date. You can still edit everything below.
              </p>
              <button
                type="button"
                onClick={handleApplyVoice}
                disabled={!transcript.trim()}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <Wand2 size={14} />
                Apply from voice
              </button>
            </div>
          </div>
        ) : (
          <p className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-600">
            Speech recognition is not supported in this browser.
          </p>
        )}

        {/* Form */}
        <form className="space-y-3" onSubmit={handleSubmit}>
          {/* TITLE */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600">
              Title
            </label>
            <input
              name="title"
              type="text"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/60"
              value={formValues.title}
              onChange={handleChange}
              placeholder="Ex: Workout routine for today"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/60"
              value={formValues.description}
              onChange={handleChange}
              placeholder="Add any extra context or checklist items for this task."
            />
          </div>

          {/* PRIORITY + STATUS + DUE DATE */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5  text-xs font-medium text-slate-600 flex items-center gap-1.5">
                <Flag size={13} className="text-slate-500" />
                Priority
              </label>
              <select
                name="priority"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                value={formValues.priority}
                onChange={handleChange}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Status
              </label>
              <select
                name="status"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                value={formValues.status}
                onChange={handleChange}
              >
                <option value="TODO">Todo</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5  text-xs font-medium text-slate-600 flex items-center gap-1.5">
                <CalendarDays size={13} className="text-slate-500" />
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                value={formValues.dueDate}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-blue-600 px-5 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition"
            >
              {isEdit ? "Update Todo" : "Create Todo"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoFormOverlay;
