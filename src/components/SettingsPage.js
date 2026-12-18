import { useState } from "react";
import {
  Sun,
  Moon,
  User,
  Globe,
  Download,
  Trash2,
  Check,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const languages = [
  { id: "uz", label: "O'zbekcha", short: "UZ" },
  { id: "ru", label: "Русский", short: "RU" },
  { id: "en", label: "English", short: "EN" },
];

export default function SettingsPage({
  tasks,
  onClearAllTasks,
  userName,
  setUserName,
  language,
  setLanguage,
  t,
}) {
  const { isDark, toggleTheme } = useTheme();
  const [nameInput, setNameInput] = useState(userName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleSaveName = (e) => {
    e.preventDefault();
    setUserName(nameInput.trim());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleExportTasks = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tasks-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleConfirmDelete = () => {
    onClearAllTasks();
    setConfirmClear(false);
  };

  const cardBg = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
    isDark
      ? "bg-slate-800 border-slate-700 text-white placeholder-slate-400 focus:border-blue-500"
      : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500"
  }`;

  return (
    <div className="max-w-4xl space-y-5">
      <div>
        <h2 className="text-xl font-bold">{t.settings.title}</h2>
        <p className="text-xs opacity-65 mt-0.5">{t.settings.subtitle}</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
      >
        <div className="flex items-center gap-2 mb-4">
          <User size={18} className="text-blue-500" />
          <h3 className="text-base font-semibold">{t.settings.profileTitle}</h3>
        </div>

        <form
          onSubmit={handleSaveName}
          className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
        >
          <input
            type="text"
            placeholder={t.settings.namePlaceholder}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className={inputClass}
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium shrink-0 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            {savedNotice ? <Check size={17} /> : null}
            <span>{savedNotice ? t.settings.saved : t.settings.save}</span>
          </button>
        </form>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
        >
          <div className="flex items-center gap-2 mb-4">
            {isDark ? (
              <Moon size={18} className="text-blue-500" />
            ) : (
              <Sun size={18} className="text-amber-500" />
            )}
            <h3 className="text-base font-semibold">{t.settings.themeTitle}</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => isDark && toggleTheme()}
              className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                !isDark
                  ? "border-blue-500 bg-blue-500/10 text-blue-600 ring-2 ring-blue-500/20"
                  : "border-slate-700 bg-slate-800/60 hover:border-slate-600"
              }`}
            >
              <Sun size={22} />
              <span className="text-xs font-semibold">
                {t.settings.lightMode}
              </span>
            </button>

            <button
              type="button"
              onClick={() => !isDark && toggleTheme()}
              className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                isDark
                  ? "border-blue-500 bg-blue-500/15 text-blue-400 ring-2 ring-blue-500/20"
                  : "border-slate-200 bg-slate-50 hover:border-slate-300"
              }`}
            >
              <Moon size={22} />
              <span className="text-xs font-semibold">
                {t.settings.darkMode}
              </span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Globe size={18} className="text-blue-500" />
            <h3 className="text-base font-semibold">{t.settings.langTitle}</h3>
          </div>

          <div className="space-y-2">
            {languages.map((lang) => {
              const active = language === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setLanguage(lang.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border flex items-center justify-between text-sm transition-all ${
                    active
                      ? "border-blue-500 bg-blue-500/10 text-blue-500 font-semibold"
                      : isDark
                      ? "border-slate-800 bg-slate-800/50 hover:border-slate-700"
                      : "border-slate-200 bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <span>{lang.label}</span>
                  <span className="text-xs opacity-70">{lang.short}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.15 }}
        className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
      >
        <h3 className="text-base font-semibold mb-4">{t.settings.dataTitle}</h3>

        <div className="space-y-3">
          <div
            className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
              isDark
                ? "bg-slate-800/50 border-slate-800"
                : "bg-slate-50 border-slate-200/80"
            }`}
          >
            <div>
              <p className="text-sm font-medium">{t.settings.exportTitle}</p>
              <p className="text-xs opacity-65 mt-0.5">
                {t.settings.exportDesc} ({tasks.length})
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportTasks}
              disabled={tasks.length === 0}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium flex items-center gap-2 transition-all active:scale-95"
            >
              <Download size={16} />
              <span>{t.settings.exportBtn}</span>
            </button>
          </div>

          <div
            className={`p-4 rounded-xl border flex flex-col gap-3 ${
              isDark
                ? "bg-red-500/5 border-red-500/20"
                : "bg-red-50/60 border-red-200/80"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-red-500">
                  {t.settings.clearTitle}
                </p>
                <p className="text-xs opacity-70 mt-0.5">
                  {t.settings.clearDesc}
                </p>
              </div>

              {!confirmClear && (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  disabled={tasks.length === 0}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium flex items-center gap-2 transition-all active:scale-95"
                >
                  <Trash2 size={16} />
                  <span>{t.settings.clearBtn}</span>
                </button>
              )}
            </div>

            <AnimatePresence>
              {confirmClear && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 border-t border-red-500/20 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-red-500 flex items-center gap-1.5">
                      <AlertTriangle size={15} />
                      {t.settings.confirmText}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                          isDark
                            ? "border-slate-700 hover:bg-slate-800"
                            : "border-slate-300 bg-white hover:bg-slate-100"
                        }`}
                      >
                        {t.settings.cancel}
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmDelete}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-600 hover:bg-red-700 text-white"
                      >
                        {t.settings.confirmDelete}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
