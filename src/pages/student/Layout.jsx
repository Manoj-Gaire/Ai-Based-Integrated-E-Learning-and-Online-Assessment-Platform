import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, ClipboardList, FileCheck2, Bot, Sparkles,
  StickyNote, Highlighter, Timer, Music2, Calendar, Award,
  LogOut, Bell, Mail, Search, ChevronDown, GraduationCap, Flame
} from "lucide-react";
import DashboardHome from "./DashboardHome";
import CoursesPage from "./CoursesPage";
import AssignmentsPage from "./AssignmentsPage";
import AssessmentPage from "./AssessmentPage";
import ChatbotPage from "./ChatbotPage";
import RecommendationsPage from "./RecommendationsPage";
import NotesPage from "./NotesPage";
import TimerPage from "./TimerPage";
import MusicPage from "./MusicPage";
import PlaceholderPage from "./PlaceholderPage";
import RoleSwitcher from "../shared/RoleSwitcher";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", page: "dashboard" },
  { icon: BookOpen, label: "My Courses", page: "courses" },
  { icon: ClipboardList, label: "Assignments", page: "assignments" },
  { icon: FileCheck2, label: "Online Assessment", page: "assessment" },
  { icon: Bot, label: "AI Chatbot", page: "chatbot" },
  { icon: Sparkles, label: "AI Recommendations", page: "recommendations" },
  { icon: StickyNote, label: "Notes", page: "notes" },
  { icon: Highlighter, label: "Note Highlighter", page: "highlighter" },
  { icon: Timer, label: "Pomodoro Timer", page: "timer" },
  { icon: Music2, label: "Study Music", page: "music" },
  { icon: Calendar, label: "Calendar", page: "calendar" },
  { icon: Award, label: "Certificates", page: "certificates" },
];

const PAGES = {
  dashboard: DashboardHome,
  courses: CoursesPage,
  assignments: AssignmentsPage,
  assessment: AssessmentPage,
  chatbot: ChatbotPage,
  recommendations: RecommendationsPage,
  notes: NotesPage,
  highlighter: () => <PlaceholderPage title="Note Highlighter" icon={Highlighter} />,
  timer: TimerPage,
  music: MusicPage,
  calendar: () => <PlaceholderPage title="Calendar" icon={Calendar} />,
  certificates: () => <PlaceholderPage title="Certificates" icon={Award} />,
};

export default function StudentLayout() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");

  const PageComponent = PAGES[activePage] || DashboardHome;

  return (
    <div className="flex min-h-screen bg-[#F4F5FA] font-sans">
      <aside className="w-64 shrink-0 bg-[#12142B] text-slate-300 flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-2 px-5 py-5">
          <div className="h-9 w-9 rounded-xl bg-violet-600 flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">EduSmart AI</p>
            <p className="text-[10px] text-slate-500">Learn · Assess · Grow</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 space-y-1 mt-2">
          {NAV_ITEMS.map((it) => (
            <button key={it.page} onClick={() => setActivePage(it.page)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                activePage === it.page ? "bg-violet-600 text-white font-medium" : "hover:bg-white/5 text-slate-300"
              }`}>
              <it.icon size={16} />
              {it.label}
            </button>
          ))}
        </nav>

        <div className="p-3 space-y-1 border-t border-white/5">
          <button onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-white/5 text-slate-300">
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="m-3 mb-4 p-3 rounded-2xl bg-linear-to-br from-orange-500/20 to-rose-500/10 border border-white/5">
          <p className="text-xs text-orange-300 font-semibold flex items-center gap-1"><Flame size={12} /> Learning Streak</p>
          <p className="text-white text-xl font-bold mt-1">12 Days</p>
          <div className="h-1.5 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
            <div className="h-full w-3/4 bg-orange-400 rounded-full" />
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6 overflow-x-hidden">
        <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
          <div>
            <h1 className="text-lg font-bold text-slate-800">My Learning Dashboard</h1>
            <p className="text-xs text-slate-400">Smart Learning, Better Future</p>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden md:flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-2 w-64">
              <Search size={14} className="text-slate-400" />
              <input placeholder="Search courses, quizzes, notes..." className="text-xs outline-none bg-transparent w-full" />
            </div>
            <button className="relative h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center">
              <Bell size={15} className="text-slate-500" />
              <span className="absolute -top-1 -right-1 h-4 w-4 text-[9px] bg-rose-500 text-white rounded-full flex items-center justify-center">3</span>
            </button>
            <RoleSwitcher currentRole="student" />
          </div>
        </div>

        <PageComponent />
      </main>
    </div>
  );
}
