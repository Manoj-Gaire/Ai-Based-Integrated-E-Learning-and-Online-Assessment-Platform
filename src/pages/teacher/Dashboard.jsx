import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, Users, ClipboardList, Bot, Sparkles,
  Calendar, Mail, LogOut, Bell, Search, ChevronDown,
  GraduationCap, Plus, Pencil, Trash2, X, Check, Ban, TrendingUp,
  UserCheck, FileCheck2, School
} from "lucide-react";
import TeacherChatbot from "./ChatbotPage";
import RoleSwitcher from "../shared/RoleSwitcher";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: BookOpen, label: "My Courses" },
  { icon: Users, label: "Applications" },
  { icon: ClipboardList, label: "Assignments" },
  { icon: FileCheck2, label: "Grading" },
  { icon: Bot, label: "AI Chatbot" },
  { icon: Sparkles, label: "AI Insights" },
  { icon: Calendar, label: "Calendar" },
  { icon: Mail, label: "Messages" },
];

const initialCourses = [
  { id: 1, name: "Data Structures & Algorithms", code: "CS201", students: 42, status: "Active", schedule: "Mon/Wed 10AM" },
  { id: 2, name: "Database Management System", code: "CS301", students: 38, status: "Active", schedule: "Tue/Thu 2PM" },
  { id: 3, name: "Operating Systems", code: "CS302", students: 35, status: "Active", schedule: "Mon/Wed 1PM" },
  { id: 4, name: "Software Engineering", code: "CS304", students: 28, status: "Inactive", schedule: "Fri 9AM" },
];

const initialApplications = [
  { id: 1, student: "Rajesh Kumar", email: "rajesh@edu.com", course: "Data Structures & Algorithms", date: "28 Jul 2026", status: "Pending" },
  { id: 2, student: "Ananya Sharma", email: "ananya@edu.com", course: "Database Management System", date: "27 Jul 2026", status: "Pending" },
  { id: 3, student: "Sita Gurung", email: "sita@edu.com", course: "Operating Systems", date: "26 Jul 2026", status: "Approved" },
  { id: 4, student: "Bikash Thapa", email: "bikash@edu.com", course: "Data Structures & Algorithms", date: "25 Jul 2026", status: "Rejected" },
  { id: 5, student: "Prakash Rai", email: "prakash@edu.com", course: "Database Management System", date: "24 Jul 2026", status: "Pending" },
];

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-400" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [courses, setCourses] = useState(initialCourses);
  const [applications, setApplications] = useState(initialApplications);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", code: "", schedule: "", status: "Active" });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function openAdd() { setEditing(null); setForm({ name: "", code: "", schedule: "", status: "Active" }); setModal(true); }

  function openEdit(c) { setEditing(c); setForm({ name: c.name, code: c.code, schedule: c.schedule, status: c.status }); setModal(true); }

  function handleSubmit(e) {
    e.preventDefault();
    if (editing) {
      setCourses((prev) => prev.map((c) => c.id === editing.id ? { ...c, ...form } : c));
    } else {
      setCourses((prev) => [...prev, { ...form, id: Math.max(...prev.map((c) => c.id), 0) + 1, students: 0 }]);
    }
    setModal(false);
  }

  function deleteCourse(id) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }

  function handleApplication(id, status) {
    setApplications((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
  }

  const totalCourses = courses.length;
  const totalStudents = courses.reduce((s, c) => s + c.students, 0);
  const pendingApps = applications.filter((a) => a.status === "Pending").length;

  return (
    <div className="flex min-h-screen bg-[#F4F5FA] font-sans">
      <aside className="w-64 shrink-0 bg-[#12142B] text-slate-300 flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-2 px-5 py-5">
          <div className="h-9 w-9 rounded-xl bg-violet-600 flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">EduSmart AI</p>
            <p className="text-[10px] text-slate-500">Teacher Portal</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 space-y-1 mt-2">
          {NAV_ITEMS.map((it) => (
            <button key={it.label} onClick={() => setActiveNav(it.label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                activeNav === it.label ? "bg-violet-600 text-white font-medium" : "hover:bg-white/5 text-slate-300"
              }`}>
              <it.icon size={16} /> {it.label}
            </button>
          ))}
        </nav>
        <div className="p-3 space-y-1 border-t border-white/5">
          <button onClick={() => navigate("/")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-white/5 text-slate-300">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 overflow-x-hidden">
        <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
          <div>
            <h1 className="text-lg font-bold text-slate-800">Teacher Dashboard</h1>
            <p className="text-xs text-slate-400">Manage classes with AI-powered insights</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center">
              <Bell size={15} className="text-slate-500" />
              <span className="absolute -top-1 -right-1 h-4 w-4 text-[9px] bg-rose-500 text-white rounded-full flex items-center justify-center">{pendingApps}</span>
            </button>
            <RoleSwitcher currentRole="teacher" />
          </div>
        </div>

        {activeNav === "Dashboard" && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-2"><School size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">My Courses</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">{totalCourses}</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2"><Users size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">Total Students</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">{totalStudents}</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2"><ClipboardList size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">Pending Applications</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">{pendingApps}</p>
                <p className="text-xs text-amber-600 font-medium mt-1">Requires review</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-2"><TrendingUp size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">Avg. Class Score</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">78%</p>
                <p className="text-xs text-sky-600 font-medium mt-1">↑ 4% this month</p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">My Courses</h3>
                <div className="space-y-2.5">
                  {courses.map((c) => (
                    <div key={c.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{c.name}</p>
                        <p className="text-[10px] text-slate-400">{c.code} · {c.schedule}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-500">{c.students} students</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${c.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>{c.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">Recent Applications</h3>
                <div className="space-y-2.5">
                  {applications.slice(0, 4).map((a) => (
                    <div key={a.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{a.student}</p>
                        <p className="text-[10px] text-slate-400">{a.course} · {a.date}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        a.status === "Approved" ? "bg-emerald-50 text-emerald-600" :
                        a.status === "Rejected" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
                      }`}>{a.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeNav === "My Courses" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 text-sm">Course Management</h3>
              <button onClick={openAdd} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
                <Plus size={14} /> Add Course
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-100">
                    <th className="py-3 pr-4 font-medium">Course Name</th>
                    <th className="py-3 pr-4 font-medium">Code</th>
                    <th className="py-3 pr-4 font-medium">Schedule</th>
                    <th className="py-3 pr-4 font-medium">Students</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c) => (
                    <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                      <td className="py-3 pr-4 font-semibold text-slate-700">{c.name}</td>
                      <td className="py-3 pr-4 text-slate-500 font-mono">{c.code}</td>
                      <td className="py-3 pr-4 text-slate-500">{c.schedule}</td>
                      <td className="py-3 pr-4 text-slate-500">{c.students}</td>
                      <td className="py-3 pr-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${c.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>{c.status}</span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => openEdit(c)} className="h-8 w-8 rounded-lg hover:bg-violet-50 text-slate-400 hover:text-violet-600 flex items-center justify-center" title="Edit"><Pencil size={14} /></button>
                          <button onClick={() => deleteCourse(c.id)} className="h-8 w-8 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center" title="Delete"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Modal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Course" : "Add Course"}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Course Name</label>
                  <input name="name" value={form.name} onChange={handleChange} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" required />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Course Code</label>
                  <input name="code" value={form.code} onChange={handleChange} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" required />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Schedule</label>
                  <input name="schedule" value={form.schedule} onChange={handleChange} placeholder="e.g. Mon/Wed 10AM" className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Status</label>
                  <select name="status" value={form.status} onChange={handleChange} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 bg-white">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex gap-3 justify-end pt-2">
                  <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
                    {editing ? "Update Course" : "Add Course"}
                  </button>
                </div>
              </form>
            </Modal>
          </div>
        )}

        {activeNav === "Applications" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">Student Course Applications</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-100">
                    <th className="py-3 pr-4 font-medium">Student</th>
                    <th className="py-3 pr-4 font-medium">Email</th>
                    <th className="py-3 pr-4 font-medium">Course</th>
                    <th className="py-3 pr-4 font-medium">Date</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((a) => (
                    <tr key={a.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-[11px] font-bold">
                            {a.student.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="font-semibold text-slate-700">{a.student}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-slate-500">{a.email}</td>
                      <td className="py-3 pr-4 text-slate-500">{a.course}</td>
                      <td className="py-3 pr-4 text-slate-500">{a.date}</td>
                      <td className="py-3 pr-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          a.status === "Approved" ? "bg-emerald-50 text-emerald-600" :
                          a.status === "Rejected" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
                        }`}>{a.status}</span>
                      </td>
                      <td className="py-3">
                        {a.status === "Pending" ? (
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => handleApplication(a.id, "Approved")}
                              className="h-8 w-8 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 flex items-center justify-center" title="Approve">
                              <Check size={14} />
                            </button>
                            <button onClick={() => handleApplication(a.id, "Rejected")}
                              className="h-8 w-8 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center" title="Reject">
                              <Ban size={14} />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeNav === "Assignments" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
            <ClipboardList size={32} className="text-violet-500 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-700">Assignment Management</p>
            <p className="text-xs text-slate-400 mt-1">Create and manage course assignments</p>
          </div>
        )}

        {activeNav === "Grading" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
            <FileCheck2 size={32} className="text-violet-500 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-700">Grading Portal</p>
            <p className="text-xs text-slate-400 mt-1">Grade student submissions and provide feedback</p>
          </div>
        )}

        {activeNav === "AI Chatbot" && <TeacherChatbot />}

        {(activeNav === "AI Insights" || activeNav === "Calendar" || activeNav === "Messages") && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
            <p className="text-sm font-semibold text-slate-700">{activeNav}</p>
            <p className="text-xs text-slate-400 mt-1">Coming soon</p>
          </div>
        )}
      </main>
    </div>
  );
}
