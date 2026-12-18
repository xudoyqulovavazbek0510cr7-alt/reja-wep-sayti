import { Home, ClipboardList, Calendar, BarChart3, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function Sidebar({ isOpen, activeTab, setActiveTab, t }) {
  const { isDark } = useTheme();

  const menuItems = [
    { id: "home", label: t.menu.home, icon: Home },
    { id: "tasks", label: t.menu.tasks, icon: ClipboardList },
    { id: "calendar", label: t.menu.calendar, icon: Calendar },
    { id: "reports", label: t.menu.reports, icon: BarChart3 },
    { id: "settings", label: t.menu.settings, icon: Settings },
  ];

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 220, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className={`overflow-hidden shrink-0 border-r min-h-[calc(100vh-65px)] transition-colors duration-300 ${
            isDark
              ? "bg-slate-900 border-slate-800 text-slate-300"
              : "bg-[#1e293b] border-slate-700 text-slate-300"
          }`}
        >
          <nav className="p-3 flex flex-col gap-1.5 w-[220px]">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
