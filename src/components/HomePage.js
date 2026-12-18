import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Check,
  Plus,
  Sparkles,
  Calendar,
  ArrowRight,
  Target,
  Clock,
  BarChart3,
  Flame,
  StickyNote,
  Flag,
  Maximize2,
  Minimize2,
  Trash2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

const uzWeekDays = [
  "Yakshanba",
  "Dushanba",
  "Seshanba",
  "Chorshanba",
  "Payshanba",
  "Juma",
  "Shanba",
];

const uzMonths = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

const quotes = {
  uz: [
    "Kichik qadamlar har kuni katta natija beradi.",
    "Bugun qilingan ish ertangi xotirjamlikdir.",
    "Fokus — muvaffaqiyatning eng qisqa yo'li.",
    "Boshlash — ishning yarmini bitirish demakdir.",
  ],
  ru: [
    "Маленькие шаги каждый день ведут к большому результату.",
    "Сделанное сегодня — спокойствие завтра.",
    "Фокус — самый короткий путь к успеху.",
    "Начать — значит сделать половину дела.",
  ],
  en: [
    "Small daily steps lead to massive results.",
    "What you finish today buys peace tomorrow.",
    "Focus is the shortest path to mastery.",
    "Starting is half the victory.",
  ],
};

const texts = {
  uz: {
    morning: "Xayrli tong",
    afternoon: "Xayrli kun",
    evening: "Xayrli kech",
    quickPlaceholder: "Tezkor topshiriq yozing va Enter bosing...",
    add: "Qo'shish",
    streakLabel: "kun",
    mainGoalTitle: "Bugungi #1 maqsad",
    mainGoalPlaceholder: "Bugun albatta bajarish kerak bo'lgan asosiy maqsad...",
    focusTitle: "Fokus taymer",
    deepWork: "Chuqur fokus",
    exitDeepWork: "Chiqish",
    focusingOn: "Joriy vazifa:",
    noFocusTask: "Ro'yxatdan biror topshiriqni tanlang",
    start: "Boshlash",
    pause: "To'xtatish",
    todayPlan: "Bugungi va yaqin rejalar",
    allTasks: "Barcha topshiriqlar",
    emptyTitle: "Bugunga reja yo'q",
    emptyDesc: "Tepadagi satrdan yangi topshiriq qo'shib boshlang.",
    focusBtn: "Fokus",
    late: "Kechikkan",
    today: "Bugun",
    habitsTitle: "Kunlik odatlar",
    habitPlaceholder: "Yangi odat...",
    notesTitle: "Tezkor qaydlar",
    notesPlaceholder: "Mayda fikrlar, havolalar yoki eslatmalarni shu yerga yozing...",
    autoSaved: "Avto-saqlanadi",
    quickNav: "Tezkor o'tish",
    openCalendar: "Kalendar",
    openReports: "Hisobotlar",
  },
  ru: {
    morning: "Доброе утро",
    afternoon: "Добрый день",
    evening: "Добрый вечер",
    quickPlaceholder: "Быстрая задача... нажмите Enter",
    add: "Добавить",
    streakLabel: "дн.",
    mainGoalTitle: "Главная цель #1",
    mainGoalPlaceholder: "Самая важная цель на сегодня...",
    focusTitle: "Фокус-таймер",
    deepWork: "Глубокий фокус",
    exitDeepWork: "Выйти",
    focusingOn: "Текущая задача:",
    noFocusTask: "Выберите задачу из списка",
    start: "Старт",
    pause: "Пауза",
    todayPlan: "План на сегодня и ближайшие дни",
    allTasks: "Все задачи",
    emptyTitle: "Задач пока нет",
    emptyDesc: "Добавьте задачу через быструю строку выше.",
    focusBtn: "Фокус",
    late: "Просрочено",
    today: "Сегодня",
    habitsTitle: "Ежедневные привычки",
    habitPlaceholder: "Новая привычка...",
    notesTitle: "Быстрые заметки",
    notesPlaceholder: "Идеи, ссылки или заметки...",
    autoSaved: "Автосохранение",
    quickNav: "Быстрый переход",
    openCalendar: "Календарь",
    openReports: "Отчёты",
  },
  en: {
    morning: "Good morning",
    afternoon: "Good afternoon",
    evening: "Good evening",
    quickPlaceholder: "Quick task... press Enter to add",
    add: "Add",
    streakLabel: "days",
    mainGoalTitle: "Today's #1 Goal",
    mainGoalPlaceholder: "The one thing you must finish today...",
    focusTitle: "Focus Timer",
    deepWork: "Deep Work",
    exitDeepWork: "Exit",
    focusingOn: "Focusing on:",
    noFocusTask: "Pick a task from the list",
    start: "Start",
    pause: "Pause",
    todayPlan: "Today & Upcoming Focus",
    allTasks: "All Tasks",
    emptyTitle: "All clear for now",
    emptyDesc: "Type a quick task above to get started.",
    focusBtn: "Focus",
    late: "Overdue",
    today: "Today",
    habitsTitle: "Daily Habits",
    habitPlaceholder: "New habit...",
    notesTitle: "Scratchpad",
    notesPlaceholder: "Jot down quick thoughts, links, or reminders...",
    autoSaved: "Auto-saved",
    quickNav: "Quick Jump",
    openCalendar: "Calendar",
    openReports: "Reports",
  },
};

const defaultHabits = [
  { id: 1, title: "Kod yozish (1 soat)", doneDate: "" },
  { id: 2, title: "Kitob o'qish", doneDate: "" },
  { id: 3, title: "Sport / mashq", doneDate: "" },
];

const priorityStripe = {
  High: "bg-red-500",
  Medium: "bg-amber-500",
  Low: "bg-emerald-500",
};

export default function HomePage({
  tasks,
  onToggleTask,
  onAddTask,
  onGoToTasks,
  onNavigate,
  userName,
  language = "uz",
}) {
  const { isDark } = useTheme();
  const txt = texts[language] || texts.uz;

  const [now, setNow] = useState(new Date());
  const [quickTitle, setQuickTitle] = useState("");
  const [focusedTaskId, setFocusedTaskId] = useState(null);
  const [timerMode, setTimerMode] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [deepWork, setDeepWork] = useState(false);

  // LocalStorage da saqlanadigan qo'shimcha funksiyalar
  const [mainGoal, setMainGoal] = useLocalStorage("tm_main_goal", {
    text: "",
    done: false,
  });
  const [notes, setNotes] = useLocalStorage("tm_scratchpad", "");
  const [habits, setHabits] = useLocalStorage("tm_habits", defaultHabits);
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  const handleModeChange = (mins) => {
    setIsRunning(false);
    setTimerMode(mins);
    setSecondsLeft(mins * 60);
  };

  const todayStr = now.toISOString().split("T")[0];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    onAddTask({
      id: Date.now(),
      title: quickTitle.trim(),
      done: false,
      category: "Personal",
      priority: "Medium",
      deadline: todayStr,
    });
    setQuickTitle("");
  };

  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, doneDate: h.doneDate === todayStr ? "" : todayStr }
          : h
      )
    );
  };

  const addHabit = (e) => {
    e.preventDefault();
    if (!newHabit.trim()) return;
    setHabits((prev) => [
      ...prev,
      { id: Date.now(), title: newHabit.trim(), doneDate: "" },
    ]);
    setNewHabit("");
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  // Sana va salomlashuv
  const hour = now.getHours();
  const greeting =
    hour < 12 ? txt.morning : hour < 18 ? txt.afternoon : txt.evening;

  const timeString = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const dateString =
    language === "uz"
      ? `${uzWeekDays[now.getDay()]}, ${now.getDate()}-${uzMonths[now.getMonth()]}`
      : now.toLocaleDateString(language === "ru" ? "ru-RU" : "en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });

  const langQuotes = quotes[language] || quotes.uz;
  const dailyQuote = langQuotes[now.getDate() % langQuotes.length];

  // Streak hisoblash (bajarilgan topshiriqlar + bugungi odatlar asosida)
  const completedCount = tasks.filter((t) => t.done).length;
  const completedHabitsToday = habits.filter((h) => h.doneDate === todayStr).length;
  const streakCount =
    completedCount > 0 || completedHabitsToday > 0
      ? Math.max(1, completedCount)
      : 0;

  const activeTasks = tasks
    .filter((task) => !task.done)
    .sort((a, b) => (a.deadline || "").localeCompare(b.deadline || ""))
    .slice(0, 5);

  const focusedTask = activeTasks.find((t) => t.id === focusedTaskId) || null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const cardBg = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  // Chuqur fokus rejimi (Deep Work Mode)
  if (deepWork) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-[75vh] flex items-center justify-center"
      >
        <div
          className={`w-full max-w-lg p-8 rounded-3xl border shadow-xl text-center space-y-6 ${cardBg}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-500 flex items-center gap-1.5">
              <Target size={15} />
              {txt.deepWork}
            </span>
            <button
              type="button"
              onClick={() => setDeepWork(false)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 border ${
                isDark
                  ? "border-slate-700 hover:bg-slate-800"
                  : "border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Minimize2 size={14} />
              <span>{txt.exitDeepWork}</span>
            </button>
          </div>

          <div className="flex justify-center gap-2">
            {[25, 15, 5].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleModeChange(m)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  timerMode === m
                    ? "bg-blue-600 text-white"
                    : isDark
                    ? "bg-slate-800 text-slate-400"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {m}m
              </button>
            ))}
          </div>

          <p className="text-7xl font-mono font-bold tracking-wider py-4">
            {mins}:{secs}
          </p>

          <p className="text-sm opacity-75">
            {focusedTask ? (
              <>
                <span>{txt.focusingOn} </span>
                <span className="font-semibold text-blue-500">
                  {focusedTask.title}
                </span>
              </>
            ) : (
              txt.noFocusTask
            )}
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className={`px-8 py-3 rounded-xl text-sm font-medium text-white flex items-center gap-2 transition-all active:scale-95 ${
                isRunning
                  ? "bg-amber-500 hover:bg-amber-600"
                  : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25"
              }`}
            >
              {isRunning ? <Pause size={18} /> : <Play size={18} />}
              <span>{isRunning ? txt.pause : txt.start}</span>
            </button>

            <button
              type="button"
              onClick={() => handleModeChange(timerMode)}
              className={`p-3 rounded-xl border transition-colors ${
                isDark
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-100 border-slate-200 hover:bg-slate-200"
              }`}
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-5">
      {/* 1. Salomlashuv + Motivatsiya + Streak + Jonli soat + Tezkor qo'shish */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`p-6 rounded-2xl border shadow-sm transition-colors duration-300 ${
          isDark
            ? "bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/50 border-slate-800"
            : "bg-gradient-to-br from-white via-white to-blue-50/70 border-slate-200"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 text-blue-500 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles size={14} />
              <span>{dateString}</span>
            </div>
            <h2 className="text-2xl font-bold">
              {greeting}
              {userName ? `, ${userName}` : ""}!
            </h2>
            <p className="text-sm opacity-70 mt-1 italic">"{dailyQuote}"</p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`px-3.5 py-2.5 rounded-2xl border flex items-center gap-2 ${
                isDark
                  ? "bg-amber-500/10 border-amber-500/25 text-amber-400"
                  : "bg-amber-50 border-amber-200 text-amber-600"
              }`}
            >
              <Flame size={18} />
              <span className="text-base font-bold">{streakCount}</span>
              <span className="text-xs opacity-80">{txt.streakLabel}</span>
            </div>

            <div
              className={`px-4 py-2.5 rounded-2xl border flex items-center gap-2.5 ${
                isDark
                  ? "bg-slate-950/70 border-slate-800"
                  : "bg-white/90 border-slate-200"
              }`}
            >
              <Clock size={18} className="text-blue-500" />
              <span className="text-2xl font-mono font-bold tracking-tight">
                {timeString}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleQuickAdd} className="flex gap-2.5">
          <input
            type="text"
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            placeholder={txt.quickPlaceholder}
            className={`flex-1 px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
              isDark
                ? "bg-slate-950/70 border-slate-700 text-white placeholder-slate-400 focus:border-blue-500"
                : "bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500"
            }`}
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center gap-2 transition-all active:scale-95 shadow-md shadow-blue-600/20 shrink-0"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">{txt.add}</span>
          </button>
        </form>
      </motion.div>

      {/* 2. Asosiy 2 ustunli ish maydoni */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Chap ustun (7 col): #1 Maqsad + Kun tartibi + Tezkor qaydlar */}
        <div className="lg:col-span-7 space-y-5">
          {/* Bugungi #1 maqsad */}
          <div
            className={`p-4 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 uppercase tracking-wider mb-2.5">
              <Flag size={14} />
              <span>{txt.mainGoalTitle}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setMainGoal((prev) => ({ ...prev, done: !prev.done }))
                }
                className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                  mainGoal.done
                    ? "bg-emerald-500 border-emerald-500 text-white"
                    : isDark
                    ? "border-slate-700 hover:border-emerald-500"
                    : "border-slate-300 hover:border-emerald-500"
                }`}
              >
                {mainGoal.done && <Check size={14} strokeWidth={3} />}
              </button>
              <input
                type="text"
                value={mainGoal.text}
                onChange={(e) =>
                  setMainGoal((prev) => ({ ...prev, text: e.target.value }))
                }
                placeholder={txt.mainGoalPlaceholder}
                className={`flex-1 bg-transparent text-sm font-medium outline-none ${
                  mainGoal.done ? "line-through opacity-50" : ""
                }`}
              />
            </div>
          </div>

          {/* Bugungi va yaqin rejalar */}
          <div
            className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold">{txt.todayPlan}</h3>
              <button
                type="button"
                onClick={onGoToTasks}
                className="text-xs font-medium text-blue-500 hover:text-blue-600 flex items-center gap-1"
              >
                <span>{txt.allTasks}</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {activeTasks.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm font-semibold">{txt.emptyTitle}</p>
                <p className="text-xs opacity-60 mt-1">{txt.emptyDesc}</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <AnimatePresence initial={false}>
                  {activeTasks.map((task) => {
                    const isLate = task.deadline && task.deadline < todayStr;
                    const isToday = task.deadline === todayStr;
                    const isFocused = focusedTaskId === task.id;

                    return (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 35, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                          isFocused
                            ? "border-blue-500 ring-2 ring-blue-500/20 bg-blue-500/5"
                            : isDark
                            ? "bg-slate-800/50 border-slate-800 hover:border-slate-700"
                            : "bg-slate-50 border-slate-200/80 hover:border-slate-300"
                        }`}
                      >
                        <span
                          className={`w-1 self-stretch rounded-full shrink-0 ${
                            priorityStripe[task.priority] || "bg-amber-500"
                          }`}
                        />

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {task.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-xs opacity-65">
                            <span>{task.category}</span>
                            <span>•</span>
                            <span
                              className={`flex items-center gap-1 ${
                                isLate
                                  ? "text-red-500 font-medium opacity-100"
                                  : isToday
                                  ? "text-blue-500 font-medium opacity-100"
                                  : ""
                              }`}
                            >
                              <Calendar size={12} />
                              {isToday ? txt.today : task.deadline}
                              {isLate && ` (${txt.late})`}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setFocusedTaskId(task.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors ${
                              isFocused
                                ? "bg-blue-600 text-white"
                                : isDark
                                ? "bg-slate-800 hover:bg-slate-700 text-slate-300"
                                : "bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                            }`}
                          >
                            <Target size={13} />
                            <span>{txt.focusBtn}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleTask(task.id)}
                            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all hover:border-emerald-500 hover:bg-emerald-500/15 hover:text-emerald-500 ${
                              isDark ? "border-slate-700" : "border-slate-300"
                            }`}
                          >
                            <Check size={15} />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Tezkor qaydlar (Scratchpad) */}
          <div
            className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <StickyNote size={17} className="text-amber-500" />
                <h3 className="text-base font-semibold">{txt.notesTitle}</h3>
              </div>
              <span className="text-[11px] opacity-55">{txt.autoSaved}</span>
            </div>

            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={txt.notesPlaceholder}
              className={`w-full p-3 rounded-xl border text-sm outline-none resize-none transition-colors ${
                isDark
                  ? "bg-slate-950/60 border-slate-800 text-slate-200 placeholder-slate-500 focus:border-blue-500"
                  : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500"
              }`}
            />
          </div>
        </div>

        {/* O'ng ustun (5 col): Fokus taymer + Mini odatlar + Tezkor o'tish */}
        <div className="lg:col-span-5 space-y-5">
          {/* Fokus taymer */}
          <div
            className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target size={18} className="text-blue-500" />
                <h3 className="text-base font-semibold">{txt.focusTitle}</h3>
              </div>

              <div className="flex items-center gap-1.5">
                {[25, 15, 5].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleModeChange(m)}
                    className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                      timerMode === m
                        ? "bg-blue-600 text-white"
                        : isDark
                        ? "bg-slate-800 text-slate-400 hover:text-white"
                        : "bg-slate-100 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {m}m
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setDeepWork(true)}
                  title={txt.deepWork}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    isDark
                      ? "bg-slate-800 border-slate-700 hover:text-blue-400"
                      : "bg-slate-100 border-slate-200 hover:text-blue-600"
                  }`}
                >
                  <Maximize2 size={14} />
                </button>
              </div>
            </div>

            <div
              className={`p-5 rounded-2xl border text-center mb-4 transition-all ${
                isRunning
                  ? "border-blue-500/50 bg-blue-500/5"
                  : isDark
                  ? "bg-slate-950/60 border-slate-800"
                  : "bg-slate-50 border-slate-200/80"
              }`}
            >
              <p className="text-5xl font-mono font-bold tracking-wider">
                {mins}:{secs}
              </p>

              <p className="text-xs opacity-65 mt-3 truncate">
                {focusedTask ? (
                  <>
                    <span className="opacity-70">{txt.focusingOn} </span>
                    <span className="font-semibold text-blue-500">
                      {focusedTask.title}
                    </span>
                  </>
                ) : (
                  txt.noFocusTask
                )}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsRunning((prev) => !prev)}
                className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2 transition-all active:scale-95 ${
                  isRunning
                    ? "bg-amber-500 hover:bg-amber-600"
                    : "bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20"
                }`}
              >
                {isRunning ? <Pause size={17} /> : <Play size={17} />}
                <span>{isRunning ? txt.pause : txt.start}</span>
              </button>

              <button
                type="button"
                onClick={() => handleModeChange(timerMode)}
                className={`p-2.5 rounded-xl border transition-colors ${
                  isDark
                    ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                    : "bg-slate-100 border-slate-200 hover:bg-slate-200"
                }`}
              >
                <RotateCcw size={18} />
              </button>
            </div>
          </div>

          {/* Mini odatlar trekeri */}
          <div
            className={`p-5 rounded-2xl border shadow-sm transition-colors duration-300 ${cardBg}`}
          >
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-base font-semibold">{txt.habitsTitle}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-medium">
                {completedHabitsToday}/{habits.length}
              </span>
            </div>

            <div className="space-y-2 mb-3">
              {habits.map((habit) => {
                const doneToday = habit.doneDate === todayStr;
                return (
                  <div
                    key={habit.id}
                    className={`px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition-colors ${
                      isDark
                        ? "bg-slate-800/50 border-slate-800"
                        : "bg-slate-50 border-slate-200/80"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleHabit(habit.id)}
                      className="flex items-center gap-2.5 flex-1 text-left min-w-0"
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                          doneToday
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : isDark
                            ? "border-slate-600"
                            : "border-slate-300"
                        }`}
                      >
                        {doneToday && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span
                        className={`text-sm truncate ${
                          doneToday ? "line-through opacity-50" : ""
                        }`}
                      >
                        {habit.title}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteHabit(habit.id)}
                      className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })}
            </div>

            <form onSubmit={addHabit} className="flex gap-2">
              <input
                type="text"
                value={newHabit}
                onChange={(e) => setNewHabit(e.target.value)}
                placeholder={txt.habitPlaceholder}
                className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${
                  isDark
                    ? "bg-slate-950/60 border-slate-800 text-white placeholder-slate-500 focus:border-blue-500"
                    : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500"
                }`}
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
              >
                <Plus size={15} />
              </button>
            </form>
          </div>

          {/* Tezkor o'tish */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate("calendar")}
              className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all hover:border-blue-500/50 ${cardBg}`}
            >
              <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-500">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">{txt.openCalendar}</p>
                <p className="text-[11px] opacity-60">{txt.quickNav}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("reports")}
              className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all hover:border-blue-500/50 ${cardBg}`}
            >
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-500">
                <BarChart3 size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">{txt.openReports}</p>
                <p className="text-[11px] opacity-60">{txt.quickNav}</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
