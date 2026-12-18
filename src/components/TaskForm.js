import { useState, useEffect } from "react";
import { Plus, Save, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function TaskForm({
  onAddTask,
  editingTask,
  onUpdateTask,
  onCancelEdit,
  t,
}) {
  const { isDark } = useTheme();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("High");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setCategory(editingTask.category);
      setPriority(editingTask.priority);
      setDeadline(editingTask.deadline);
    } else {
      setTitle("");
      setCategory("Study");
      setPriority("High");
      setDeadline("");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTask) {
      onUpdateTask({
        ...editingTask,
        title: title.trim(),
        category,
        priority,
        deadline,
      });
    } else {
      onAddTask({
        id: Date.now(),
        title: title.trim(),
        done: false,
        category,
        priority,
        deadline: deadline || new Date().toISOString().split("T")[0],
      });
    }

    setTitle("");
    setCategory("Study");
    setPriority("High");
    setDeadline("");
  };

  const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
    isDark
      ? "bg-slate-800 border-slate-700 text-white placeholder-slate-400 focus:border-blue-500"
      : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500"
  }`;

  return (
    <div
      className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${
        isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold">
          {editingTask ? t.form.editTitle : t.form.addTitle}
        </h2>
        {editingTask && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="p-1 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium mb-1 opacity-75">
            {t.form.titleLabel}
          </label>
          <input
            type="text"
            placeholder={t.form.titlePlaceholder}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium mb-1 opacity-75">
            {t.form.categoryLabel}
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            <option value="Study">{t.category.Study}</option>
            <option value="Work">{t.category.Work}</option>
            <option value="Project">{t.category.Project}</option>
            <option value="Personal">{t.category.Personal}</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium mb-1 opacity-75">
            {t.form.priorityLabel}
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className={inputClass}
          >
            <option value="High">{t.priority.High}</option>
            <option value="Medium">{t.priority.Medium}</option>
            <option value="Low">{t.priority.Low}</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium mb-1 opacity-75">
            {t.form.deadlineLabel}
          </label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md shadow-blue-600/20"
        >
          {editingTask ? <Save size={18} /> : <Plus size={18} />}
          <span>{editingTask ? t.form.saveBtn : t.form.addBtn}</span>
        </button>
      </form>
    </div>
  );
}
