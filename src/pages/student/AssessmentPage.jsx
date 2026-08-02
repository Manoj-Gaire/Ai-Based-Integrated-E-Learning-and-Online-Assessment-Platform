import { FileCheck2, Clock, Award } from "lucide-react";
import Card from "./Card";

const assessments = [
  { name: "Data Structures Quiz", questions: 20, duration: "30 min", date: "05 Aug", status: "Upcoming" },
  { name: "DBMS Mid-Term", questions: 50, duration: "2 hrs", date: "09 Aug", status: "Upcoming" },
  { name: "Operating Systems Test", questions: 30, duration: "1 hr", date: "12 Aug", status: "Upcoming" },
  { name: "Weekly Math Quiz", questions: 10, duration: "15 min", date: "Completed", status: "Completed", score: "9/10" },
  { name: "C Programming Lab", questions: 5, duration: "1 hr", date: "Completed", status: "Completed", score: "48/50" },
];

export default function AssessmentPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assessments.map((a) => (
          <div key={a.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${a.status === "Upcoming" ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"}`}>
                  <FileCheck2 size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{a.name}</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">{a.questions} questions · {a.duration}</p>
                </div>
              </div>
              {a.score && <span className="text-sm font-bold text-emerald-600">{a.score}</span>}
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Clock size={12} />
                <span>{a.date}</span>
              </div>
              {a.status === "Upcoming" ? (
                <button className="px-3 py-1.5 text-[11px] font-medium bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition">Start</button>
              ) : (
                <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                  <Award size={12} /> Completed
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
