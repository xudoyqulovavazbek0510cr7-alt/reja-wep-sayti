import { Check, Pencil, Trash2, ArrowRight, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const priorityConfig = {
  High: {
    label: "Oliy",
    dot: "bg-red-500",
    badge: "bg-red-500/15 text-red-500",
  },
  Medium: {
    label: "O'rta",
    dot: "bg-amber-500",
    badge: "bg-amber-500/15 text-amber-500",
  },
  Low: {
    label: "Past",
    dot: "bg-emerald-500",
    badge: "bg-emerald-500/15 text-emerald-500",
  },
};

export default function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onEditTask,
  onShowAll,
}) {
  const { isDark } = useTheme();
  const visibleTasks = tasks.slice(0, 6);

  return (
    <div
      className={`p-5 rounded-2xl border shadow-sm flex flex-col justify-between transition-colors duration-300 ${
        isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold">Topshiriqlar</h2>
          <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500 font-medium">
            {tasks.length} ta
          </span>
        </div>

        {visibleTasks.length === 0 ? (
          <div className="py-12 text-center text-sm opacity-60">
            Hozircha topshiriqlar yo'q. Yangi topshiriq qo'shing.
          </div>
        ) : (
          <div className="space-y-2.5">
            <AnimatePresence initial={false}>
              {visibleTasks.map((task) => {
                const pStyle =
                  priorityConfig[task.priority] || priorityConfig.Medium;

                return (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: -12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 40, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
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
                        {pStyle.label}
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

      {tasks.length > 0 && (
        <button
          type="button"
          onClick={onShowAll}
          className="mt-4 pt-3 border-t border-slate-500/15 w-full flex items-center justify-center gap-1.5 text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors"
        >
          <span>Barchasi</span>
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}
