import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Trash2,
  Calendar as CalendarIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const priorityColors = {
  High: "bg-red-500",
  Medium: "bg-amber-500",
  Low: "bg-emerald-500",
};

const priorityBadge = {
  High: "bg-red-500/15 text-red-500",
  Medium: "bg-amber-500/15 text-amber-500",
  Low: "bg-emerald-500/15 text-emerald-500",
};

function formatDate(year, month, day) {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export default function CalendarPage({ tasks, onToggleTask, onDeleteTask, t }) {
  const { isDark } = useTheme();
  const today = new Date();
  const todayStr = formatDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(todayStr);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(todayStr);
  };

  const getTasksByDate = (dateStr) =>
    tasks.filter((task) => task.deadline === dateStr);

  const selectedDayTasks = getTasksByDate(selectedDate);
  const emptyCells = Array.from({ length: firstDayIndex });
  const dayCells = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const cardBg = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div
        className={`lg:col-span-8 p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-lg font-bold">
            {t.calendar.months[month]} {year}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToToday}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                isDark
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-50 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {t.calendar.today}
            </button>

            <button
              type="button"
              onClick={prevMonth}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-50 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={nextMonth}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-50 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2 text-center">
          {t.calendar.weekDays.map((day) => (
            <div key={day} className="text-xs font-semibold opacity-60 py-1">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {emptyCells.map((_, index) => (
            <div key={`empty-${index}`} className="h-24 rounded-xl opacity-0" />
          ))}

          {dayCells.map((day) => {
            const dateStr = formatDate(year, month, day);
            const dayTasks = getTasksByDate(dateStr);
            const isSelected = selectedDate === dateStr;
            const isToday = todayStr === dateStr;

            return (
              <button
                key={dateStr}
                type="button"
                onClick={() => setSelectedDate(dateStr)}
                className={`h-24 p-2 rounded-xl border text-left flex flex-col justify-between transition-all overflow-hidden ${
                  isSelected
                    ? "border-blue-500 ring-2 ring-blue-500/20 bg-blue-500/10"
                    : isDark
                    ? "bg-slate-800/50 border-slate-800 hover:border-slate-600"
                    : "bg-slate-50 border-slate-200/80 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-xs font-semibold w-6 h-6 rounded-full flex items-center justify-center ${
                      isToday ? "bg-blue-600 text-white" : ""
                    }`}
                  >
                    {day}
                  </span>

                  {dayTasks.length > 0 && (
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-blue-500/15 text-blue-500">
                      {dayTasks.length}
                    </span>
                  )}
                </div>

                <div className="space-y-1 w-full">
                  {dayTasks.slice(0, 2).map((task) => (
                    <div
                      key={task.id}
                      className={`text-[10px] px-1.5 py-0.5 rounded truncate flex items-center gap-1 ${
                        task.done
                          ? "opacity-45 line-through"
                          : isDark
                          ? "bg-slate-700/80"
                          : "bg-white shadow-sm"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          priorityColors[task.priority] || "bg-amber-500"
                        }`}
                      />
                      <span className="truncate">{task.title}</span>
                    </div>
                  ))}
                  {dayTasks.length > 2 && (
                    <p className="text-[10px] opacity-60 pl-1">
                      +{dayTasks.length - 2} {t.calendar.more}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`lg:col-span-4 p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarIcon size={18} className="text-blue-500" />
            <h3 className="text-base font-semibold">{selectedDate}</h3>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500 font-medium">
            {selectedDayTasks.length} {t.unit}
          </span>
        </div>

        {selectedDayTasks.length === 0 ? (
          <div className="py-12 text-center text-sm opacity-60">
            {t.calendar.noTasks}
          </div>
        ) : (
          <div className="space-y-2.5">
            <AnimatePresence initial={false}>
              {selectedDayTasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 30, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-2.5 ${
                    isDark
                      ? "bg-slate-800/60 border-slate-700/70"
                      : "bg-slate-50 border-slate-200/80"
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium truncate ${
                        task.done ? "line-through opacity-50" : ""
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs opacity-65">
                        {task.category}
                      </span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          priorityBadge[task.priority] || priorityBadge.Medium
                        }`}
                      >
                        {t.priority[task.priority] || task.priority}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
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
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
