import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ isSidebarOpen, onToggleSidebar }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      className={`w-full px-5 py-3.5 flex items-center justify-between border-b transition-colors duration-300 ${
        isDark
          ? "bg-slate-900 border-slate-800 text-white"
          : "bg-[#1e293b] border-slate-700 text-white"
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors active:scale-95"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <h1 className="text-lg font-semibold tracking-wide">Task Manager</h1>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-300 active:scale-95 ${
          isDark
            ? "bg-slate-800 hover:bg-slate-700 text-yellow-400 border border-slate-700"
            : "bg-slate-700/80 hover:bg-slate-700 text-slate-100 border border-slate-600"
        }`}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
        <span>{isDark ? "Light" : "Dark"}</span>
      </button>
    </header>
  );
}
