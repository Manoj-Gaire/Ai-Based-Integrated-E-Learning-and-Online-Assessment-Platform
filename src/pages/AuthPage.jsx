import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Mail, Lock, User, Eye, EyeOff } from "lucide-react";

const ROLES = [
  { value: "student", label: "Student", desc: "Access courses, assignments & AI tools" },
  { value: "teacher", label: "Teacher", desc: "Manage classes, grading & insights" },
  { value: "parent", label: "Parent", desc: "Track your child's progress" },
  { value: "admin", label: "Admin", desc: "Platform-wide management & analytics" },
];

function RoleCard({ value, label, desc, selected, onSelect }) {
  return (
    <button type="button" onClick={() => onSelect(value)}
      className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition ${
        selected ? "border-violet-500 bg-violet-50 ring-1 ring-violet-200" : "border-slate-200 bg-white hover:border-slate-300"
      }`}>
      <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition ${
        selected ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500"
      }`}><User size={18} /></div>
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="text-xs text-slate-400">{desc}</p>
      </div>
    </button>
  );
}

const DESTINATIONS = {
  student: "/dashboard",
  teacher: "/teacher",
  parent: "/parent",
  admin: "/admin",
};

export default function AuthPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ email: "", password: "", name: "", confirmPassword: "" });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (tab === "signup" && form.password !== form.confirmPassword) return;
    navigate(DESTINATIONS[role]);
  }

  return (
    <div className="min-h-screen bg-[#F4F5FA] flex font-sans">
      <div className="hidden lg:flex w-1/2 bg-[#12142B] flex-col justify-between p-12 relative overflow-hidden">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-violet-600 flex items-center justify-center">
            <GraduationCap size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-tight">EduSmart AI</p>
            <p className="text-xs text-slate-500">Learn · Assess · Grow</p>
          </div>
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-white leading-tight">Smart Learning,<br /><span className="text-violet-400">Powered by AI</span></h1>
          <p className="text-slate-400 text-sm max-w-md leading-relaxed">Personalized education platform with AI-driven insights, real-time progress tracking, and smart recommendations for students, teachers, and parents.</p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { label: "Students", value: "2,400+" },
              { label: "Courses", value: "146" },
              { label: "AI Insights", value: "Real-time" },
            ].map((s) => (
              <div key={s.label} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-slate-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-600">&copy; 2026 EduSmart AI. All rights reserved.</p>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="h-9 w-9 rounded-xl bg-violet-600 flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <p className="text-white font-bold text-sm bg-[#12142B] px-3 py-1.5 rounded-lg">EduSmart AI</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
              {["login", "signup"].map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${
                    tab === t ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"
                  }`}>
                  {t === "login" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            <h2 className="text-xl font-bold text-slate-800">{tab === "login" ? "Welcome back" : "Create account"}</h2>
            <p className="text-sm text-slate-400 mt-1 mb-6">
              {tab === "login" ? "Sign in to access your personalized dashboard" : "Choose your role and get started"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === "signup" && (
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe"
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition bg-white" required />
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com"
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition bg-white" required />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="••••••••"
                    className="w-full pl-9 pr-9 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition bg-white" required />
                  <button type="button" onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {tab === "signup" && (
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Confirm Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition bg-white" required />
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">I am a</label>
                <div className="grid grid-cols-1 gap-2">
                  {ROLES.map((r) => (
                    <RoleCard key={r.value} {...r} selected={role === r.value} onSelect={setRole} />
                  ))}
                </div>
              </div>

              <button type="submit"
                className="w-full bg-violet-600 text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-violet-700 transition">
                {tab === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            <p className="text-xs text-slate-400 text-center mt-4">
              {tab === "login" ? (
                <>Don't have an account? <button onClick={() => setTab("signup")} className="text-violet-600 font-medium hover:underline">Sign up</button></>
              ) : (
                <>Already have an account? <button onClick={() => setTab("login")} className="text-violet-600 font-medium hover:underline">Sign in</button></>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
