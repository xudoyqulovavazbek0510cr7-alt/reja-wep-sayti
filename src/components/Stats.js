import { useEffect, useState } from "react";
import { ClipboardList, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { animate } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

function CountUp({ value }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.7,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{displayValue}</span>;
}

export default function Stats({ tasks }) {
  const { isDark } = useTheme();
  const today = new Date().toISOString().split("T")[0];

  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;
  const overdue = tasks.filter(
    (t) => !t.done && t.deadline && t.deadline < today
  ).length;
  const inProgress = tasks.filter(
    (t) => !t.done && (!t.deadline || t.deadline >= today)
  ).length;

  const cards = [
    {
      label: "Jami",
      value: total,
      icon: ClipboardList,
      color: "text-blue-500 bg-blue-500/15",
    },
    {
      label: "Bajarilgan",
      value: completed,
      icon: CheckCircle2,
      color: "text-emerald-500 bg-emerald-500/15",
    },
    {
      label: "Jarayonda",
      value: inProgress,
      icon: Clock,
      color: "text-amber-500 bg-amber-500/15",
    },
    {
      label: "Kechikkan",
      value: overdue,
      icon: AlertCircle,
      color: "text-red-500 bg-red-500/15",
    },
  ];

  return (
    <div
      className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${
        isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
      }`}
    >
      <h2 className="text-base font-semibold mb-4">Statistika</h2>

      <div className="space-y-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`p-3.5 rounded-xl border flex items-center gap-3.5 transition-colors ${
                isDark
                  ? "bg-slate-800/60 border-slate-700/70"
                  : "bg-slate-50 border-slate-200/80"
              }`}
            >
              <div className={`p-2.5 rounded-xl ${card.color}`}>
                <Icon size={22} />
              </div>
              <div>
                <p className="text-2xl font-bold leading-none">
                  <CountUp value={card.value} />
                </p>
                <p className="text-xs opacity-65 mt-1">{card.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
