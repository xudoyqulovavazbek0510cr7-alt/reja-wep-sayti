import { useState } from "react";
import { Search, Check, Pencil, Trash2, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import TaskForm from "./TaskForm";

const priorityStyle = {
  High: { dot: "bg-red-500", badge: "bg-red-500/15 text-red-500" },
  Medium: { dot: "bg-amber-500", badge: "bg-amber-500/15 text-amber-500" },
  Low: { dot: "bg-emerald-500", badge: "bg-emerald-500/15 text-emerald-500" },
};

export default function TasksPage({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  editingTask,
  onEditTask,
  onUpdateTask,
  onCancelEdit,
  t,
}) {
  const { isDark } = useTheme();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.category.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "done" && task.done) ||
      (statusFilter === "active" && !task.done);

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const inputClass = `px-3.5 py-2 rounded-xl border text-sm outline-none transition-colors ${
    isDark
      ? "bg-slate-800 border-slate-700 text-white placeholder-slate-400 focus:border-blue-500"
      : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500"
  }`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-4">
        <TaskForm
          onAddTask={onAddTask}
          editingTask={editingTask}
          onUpdateTask={onUpdateTask}
          onCancelEdit={onCancelEdit}
          t={t}
        />
      </div>

      <div
        className={`lg:col-span-8 p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${
          isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold">{t.tasksPage.allTasks}</h2>
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500 font-medium">
              {filteredTasks.length} / {tasks.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50"
              />
              <input
                type="text"
                placeholder={t.tasksPage.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${inputClass} pl-9 w-44`}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={inputClass}
            >
              <option value="all">{t.tasksPage.filterAll}</option>
              <option value="active">{t.tasksPage.filterActive}</option>
              <option value="done">{t.tasksPage.filterDone}</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className={inputClass}
            >
              <option value="all">{t.tasksPage.allPriorities}</option>
              <option value="High">{t.priority.High}</option>
              <option value="Medium">{t.priority.Medium}</option>
              <option value="Low">{t.priority.Low}</option>
            </select>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="py-16 text-center text-sm opacity-60">
            {t.tasksPage.empty}
          </div>
        ) : (
          <div className="space-y-2.5">
            <AnimatePresence initial={false}>
              {filteredTasks.map((task) => {
                const pStyle = priorityStyle[task.priority] || priorityStyle.Medium;

                return (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: -12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 40, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                      isDark
                        ? "bg-slate-800/60 border-slate-700/70 hover:border-slate-600"
                        : "bg-slate-50 border-slate-200/80 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${pStyle.dot}`}
                      />
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium truncate ${
                            task.done ? "line-through opacity-50" : ""
                          }`}
                        >
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-xs opacity-65">
                          <span>{task.category}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {task.deadline}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-md font-medium ${pStyle.badge}`}
                      >
                        {t.priority[task.priority] || task.priority}
                      </span>

                      <button
                        type="button"
                        onClick={() => onEditTask(task)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                          task.done
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : isDark
                            ? "border-slate-600 hover:border-blue-500"
                            : "border-slate-300 hover:border-blue-500"
                        }`}
                      >
                        {task.done && <Check size={13} strokeWidth={3} />}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
