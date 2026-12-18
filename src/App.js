import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import HomePage from "./components/HomePage";
import TasksPage from "./components/TasksPage";
import CalendarPage from "./components/CalendarPage";
import ReportsPage from "./components/ReportsPage";
import SettingsPage from "./components/SettingsPage";
import { useTheme } from "./context/ThemeContext";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { translations } from "./translations";

const initialTasks = [
  {
    id: 1,
    title: "Loyiha rejasini tayyorlash",
    done: false,
    category: "Project",
    priority: "High",
    deadline: "2026-12-20",
  },
  {
    id: 2,
    title: "Dizayn maketini yaratish",
    done: true,
    category: "Work",
    priority: "Medium",
    deadline: "2026-12-18",
  },
  {
    id: 3,
    title: "React Context mavzusini takrorlash",
    done: false,
    category: "Study",
    priority: "Low",
    deadline: "2026-12-22",
  },
  {
    id: 4,
    title: "Hujjat tayyorlash",
    done: false,
    category: "Work",
    priority: "High",
    deadline: "2026-12-10",
  },
];

export default function App() {
  const { isDark } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("home");
  const [tasks, setTasks] = useLocalStorage("task_manager_tasks", initialTasks);
  const [userName, setUserName] = useLocalStorage("task_manager_user", "");
  const [language, setLanguage] = useLocalStorage("task_manager_lang", "uz");
  const [editingTask, setEditingTask] = useState(null);

  const t = translations[language] || translations.uz;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const addTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  };

  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    setEditingTask(null);
  };

  const clearAllTasks = () => {
    setTasks([]);
    setEditingTask(null);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
      }`}
    >
      <Navbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
        userName={userName}
        t={t}
      />

      <div className="flex">
        <Sidebar
          isOpen={isSidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          t={t}
        />

        <main className="flex-1 p-5 lg:p-6 overflow-x-hidden">
          {activeTab === "home" && (
            <HomePage
              tasks={tasks}
              onToggleTask={toggleTask}
              onAddTask={addTask}
              onGoToTasks={() => setActiveTab("tasks")}
              onNavigate={setActiveTab}
              userName={userName}
              language={language}
            />
          )}

          {activeTab === "tasks" && (
            <TasksPage
              tasks={tasks}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              editingTask={editingTask}
              onEditTask={setEditingTask}
              onUpdateTask={updateTask}
              onCancelEdit={() => setEditingTask(null)}
              t={t}
            />
          )}

          {activeTab === "calendar" && (
            <CalendarPage
              tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              t={t}
            />
          )}

          {activeTab === "reports" && <ReportsPage tasks={tasks} t={t} />}

          {activeTab === "settings" && (
            <SettingsPage
              tasks={tasks}
              onClearAllTasks={clearAllTasks}
              userName={userName}
              setUserName={setUserName}
              language={language}
              setLanguage={setLanguage}
              t={t}
            />
          )}
        </main>
      </div>
    </div>
  );
}
