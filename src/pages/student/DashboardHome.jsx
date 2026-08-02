import { BarChart3, BookOpen, Calendar, ClipboardList, Flame, Sparkles, Timer, TrendingUp, UserCheck, Activity } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, PieChart, Pie, Cell } from "recharts";
import StatCard from "./StatCard";
import Card from "./Card";
import ProgressRow from "./ProgressRow";
import GaugeRing from "./GaugeRing";
import AIPerformanceAnalytics from "./AIPerformanceAnalytics";
import AIRecommendations from "./AIRecommendations";
import AIChatbot from "../shared/AIChatbot";
import PomodoroTimer from "./PomodoroTimer";
import StudyMusic from "./StudyMusic";

const studyActivity = [
  { day: "Mon", hrs: 3 }, { day: "Tue", hrs: 5 }, { day: "Wed", hrs: 4 },
  { day: "Thu", hrs: 6 }, { day: "Fri", hrs: 3.5 }, { day: "Sat", hrs: 2 }, { day: "Sun", hrs: 1 },
];

const subjectPerf = [
  { name: "Data Structures", value: 92, color: "#6C5DD3" },
  { name: "DBMS", value: 89, color: "#22C55E" },
  { name: "Operating Systems", value: 81, color: "#F59E0B" },
  { name: "Computer Networks", value: 78, color: "#F43F5E" },
  { name: "AI", value: 90, color: "#06B6D4" },
];

const myCourses = [
  { name: "Data Structures & Algo", pct: 88, color: "sky" },
  { name: "Database Management System", pct: 92, color: "violet" },
  { name: "Operating Systems", pct: 75, color: "amber" },
  { name: "Computer Networks", pct: 81, color: "cyan" },
  { name: "Artificial Intelligence", pct: 78, color: "emerald" },
];

const upcomingAssessments = [
  { name: "Data Structures Quiz", date: "05 Aug" },
  { name: "DBMS Mid-Term", date: "09 Aug" },
  { name: "Operating Systems Test", date: "12 Aug" },
  { name: "AI Assignment", date: "15 Aug" },
];

export default function DashboardHome() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard icon={TrendingUp} label="Overall Progress" value="82%" sub="↑ 12% from last month" accent="emerald" />
        <StatCard icon={UserCheck} label="Attendance" value="91%" sub="↑ 5% from last month" accent="sky" />
        <StatCard icon={Sparkles} label="AI Predicted Score" value="3.65 / 4.00" sub="Good performance" accent="violet" />
        <StatCard icon={Calendar} label="Upcoming Exams" value="2" sub="This week" accent="amber" />
        <StatCard icon={Timer} label="Weekly Study Hours" value="18.6 hrs" sub="↑ 2.4 hrs from last week" accent="cyan" />
        <StatCard icon={Flame} label="Learning Streak" value="12 Days" sub="Keep it up!" accent="rose" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        <Card title="My Courses" icon={BookOpen} action="View All" className="xl:col-span-1">
          {myCourses.map((c) => <ProgressRow key={c.name} name={c.name} pct={c.pct} color={c.color} />)}
        </Card>
        <AIPerformanceAnalytics />
        <div className="xl:col-span-2"><AIChatbot /></div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card title="Upcoming Assessments" icon={ClipboardList} action="View All">
          <div className="space-y-2.5">
            {upcomingAssessments.map((a) => (
              <div key={a.name} className="flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium">{a.name}</span>
                <span className="text-slate-400">{a.date}</span>
              </div>
            ))}
          </div>
        </Card>
        <AIRecommendations />
        <PomodoroTimer />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card title="Weekly Study Activity" icon={Activity}>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={studyActivity}>
              <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Bar dataKey="hrs" fill="#6C5DD3" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Subject Performance" icon={BarChart3}>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={110} height={110}>
              <PieChart>
                <Pie data={subjectPerf} dataKey="value" innerRadius={35} outerRadius={50} paddingAngle={3}>
                  {subjectPerf.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 text-[11px]">
              {subjectPerf.map((s) => (
                <div key={s.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  <span className="text-slate-500">{s.name} — <b className="text-slate-700">{s.value}%</b></span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <StudyMusic />
      </div>
    </div>
  );
}
