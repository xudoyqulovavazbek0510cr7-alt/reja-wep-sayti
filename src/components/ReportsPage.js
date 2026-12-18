import { useState, useEffect } from "react";
import { BarChart3, PieChart, Flame, Award } from "lucide-react";
import { motion, animate } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

function CountUp({ value }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{displayValue}</span>;
}

const categoriesList = [
  { key: "Work", label: "Work", color: "bg-blue-500" },
  { key: "Study", label: "Study", color: "bg-violet-500" },
  { key: "Project", label: "Project", color: "bg-emerald-500" },
  { key: "Personal", label: "Personal", color: "bg-amber-500" },
];

export default function ReportsPage({ tasks, t }) {
  const { isDark } = useTheme();
  const [period, setPeriod] = useState("all");

  const periodOptions = [
    { id: "week", label: t.reports.week },
    { id: "month", label: t.reports.month },
    { id: "all", label: t.reports.all },
  ];

  const now = new Date();
  const todayStr = now.toISOString().split("T")[0];

  const filteredTasks = tasks.filter((task) => {
    if (period === "all") return true;
    if (!task.deadline) return false;

    const taskDate = new Date(task.deadline + "T00:00:00");

    if (period === "month") {
      return (
        taskDate.getFullYear() === now.getFullYear() &&
        taskDate.getMonth() === now.getMonth()
      );
    }

    if (period === "week") {
      const startOfWeek = new Date(now);
      const day = (now.getDay() + 6) % 7;
      startOfWeek.setDate(now.getDate() - day);
      startOfWeek.setHours(0, 0, 0, 0);

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      return taskDate >= startOfWeek && taskDate <= endOfWeek;
    }

    return true;
  });

  const total = filteredTasks.length;
  const completed = filteredTasks.filter((item) => item.done).length;
  const overdue = filteredTasks.filter(
    (item) => !item.done && item.deadline && item.deadline < todayStr
  ).length;
  const inProgress = filteredTasks.filter(
    (item) => !item.done && (!item.deadline || item.deadline >= todayStr)
  ).length;

  const completedPct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const inProgressPct = total > 0 ? Math.round((inProgress / total) * 100) : 0;
  const overduePct = total > 0 ? Math.round((overdue / total) * 100) : 0;

  const categoryStats = categoriesList.map((cat) => {
    const count = filteredTasks.filter((item) => item.category === cat.key).length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return { ...cat, count, pct };
  });

  const maxCategoryCount = Math.max(...categoryStats.map((c) => c.count), 1);
  const topCategory = [...categoryStats].sort((a, b) => b.count - a.count)[0];

  const priorityStats = [
    {
      label: t.priority.High,
      count: filteredTasks.filter((item) => item.priority === "High").length,
      color: "bg-red-500",
    },
    {
      label: t.priority.Medium,
      count: filteredTasks.filter((item) => item.priority === "Medium").length,
      color: "bg-amber-500",
    },
    {
      label: t.priority.Low,
      count: filteredTasks.filter((item) => item.priority === "Low").length,
      color: "bg-emerald-500",
    },
  ];

  // SVG Donut grafik (3 ta holat uchun)
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const completedLen = total > 0 ? (completed / total) * circumference : 0;
  const inProgressLen = total > 0 ? (inProgress / total) * circumference : 0;
  const overdueLen = total > 0 ? (overdue / total) * circumference : 0;

  const cardBg = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{t.reports.title}</h2>
          <p className="text-xs opacity-65 mt-0.5">{t.reports.subtitle}</p>
        </div>

        <div
          className={`p-1 rounded-xl border flex items-center gap-1 ${
            isDark
              ? "bg-slate-900 border-slate-800"
              : "bg-white border-slate-200"
          }`}
        >
          {periodOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPeriod(opt.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                period === opt.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div
          className={`lg:col-span-5 p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
        >
          <div className="flex items-center gap-2 mb-5">
            <PieChart size={18} className="text-blue-500" />
            <h3 className="text-base font-semibold">
              {t.reports.completionTitle}
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  strokeWidth="14"
                  className={isDark ? "stroke-slate-800" : "stroke-slate-100"}
                />

                {completed > 0 && (
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    strokeWidth="14"
                    className="stroke-emerald-500"
                    initial={{ strokeDasharray: `0 ${circumference}` }}
                    animate={{
                      strokeDasharray: `${completedLen} ${circumference}`,
                    }}
                    strokeDashoffset={0}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                )}

                {inProgress > 0 && (
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    strokeWidth="14"
                    className="stroke-amber-500"
                    initial={{
                      strokeDasharray: `0 ${circumference}`,
                      strokeDashoffset: -completedLen,
                    }}
                    animate={{
                      strokeDasharray: `${inProgressLen} ${circumference}`,
                      strokeDashoffset: -completedLen,
                    }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                )}

                {overdue > 0 && (
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    strokeWidth="14"
                    className="stroke-red-500"
                    initial={{
                      strokeDasharray: `0 ${circumference}`,
                      strokeDashoffset: -(completedLen + inProgressLen),
                    }}
                    animate={{
                      strokeDasharray: `${overdueLen} ${circumference}`,
                      strokeDashoffset: -(completedLen + inProgressLen),
                    }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                )}
              </svg>

              <div className="absolute text-center">
                <p className="text-2xl font-bold leading-none">
                  <CountUp value={completedPct} />%
                </p>
                <p className="text-[11px] opacity-60 mt-1">
                  {t.reports.doneLabel}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm w-full sm:w-auto">
              <div className="flex items-center justify-between gap-6">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  {t.reports.completed}
                </span>
                <span className="font-semibold">
                  <CountUp value={completed} /> {t.unit} ({completedPct}%)
                </span>
              </div>

              <div className="flex items-center justify-between gap-6">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  {t.reports.inProgress}
                </span>
                <span className="font-semibold">
                  <CountUp value={inProgress} /> {t.unit} ({inProgressPct}%)
                </span>
              </div>

              <div className="flex items-center justify-between gap-6">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  {t.reports.overdue}
                </span>
                <span className="font-semibold">
                  <CountUp value={overdue} /> {t.unit} ({overduePct}%)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`lg:col-span-7 p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
        >
          <div className="flex items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-blue-500" />
              <h3 className="text-base font-semibold">
                {t.reports.categoryTitle}
              </h3>
            </div>
            {topCategory && topCategory.count > 0 && (
              <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500 font-medium flex items-center gap-1">
                <Award size={13} />
                {t.reports.topCategory}: {topCategory.label}
              </span>
            )}
          </div>

          {total === 0 ? (
            <div className="h-52 flex items-center justify-center text-sm opacity-60">
              {t.reports.noData}
            </div>
          ) : (
            <div className="h-52 flex items-end justify-around gap-4 pt-6 pb-2">
              {categoryStats.map((cat) => {
                const heightPct = Math.round(
                  (cat.count / maxCategoryCount) * 100
                );

                return (
                  <div
                    key={cat.key}
                    className="flex-1 h-full flex flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs font-semibold">
                      <CountUp value={cat.count} />
                    </span>

                    <div
                      className={`w-full max-w-[56px] h-full rounded-xl flex items-end overflow-hidden p-1 ${
                        isDark ? "bg-slate-800/80" : "bg-slate-100"
                      }`}
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{
                          height:
                            cat.count > 0
                              ? `${Math.max(heightPct, 12)}%`
                              : "0%",
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className={`w-full rounded-lg ${cat.color}`}
                      />
                    </div>

                    <div className="text-center">
                      <p className="text-xs font-medium">{cat.label}</p>
                      <p className="text-[10px] opacity-55">{cat.pct}%</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div
        className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
      >
        <div className="flex items-center gap-2 mb-4">
          <Flame size={18} className="text-amber-500" />
          <h3 className="text-base font-semibold">{t.reports.priorityTitle}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {priorityStats.map((item) => {
            const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;

            return (
              <div
                key={item.label}
                className={`p-4 rounded-xl border ${
                  isDark
                    ? "bg-slate-800/50 border-slate-800"
                    : "bg-slate-50 border-slate-200/80"
                }`}
              >
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-xs opacity-70">
                    <CountUp value={item.count} /> {t.unit} ({pct}%)
                  </span>
                </div>
                <div
                  className={`w-full h-2.5 rounded-full overflow-hidden ${
                    isDark ? "bg-slate-700" : "bg-slate-200"
                  }`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
