import { StickyNote, Plus, FileText, Trash2 } from "lucide-react";
import { useState } from "react";
import Card from "./Card";

export default function NotesPage() {
  const [notes, setNotes] = useState([
    { id: 1, title: "DBMS Normalization Notes", date: "28 Jul 2026", preview: "1NF, 2NF, 3NF, BCNF definitions and examples..." },
    { id: 2, title: "Data Structures - Trees", date: "25 Jul 2026", preview: "Binary trees, AVL trees, Red-Black trees overview..." },
    { id: 3, title: "OS Process Scheduling", date: "22 Jul 2026", preview: "FCFS, SJF, Round Robin, Priority scheduling algorithms..." },
  ]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400">{notes.length} notes</p>
        <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
          <Plus size={14} /> New Note
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {notes.map((n) => (
          <div key={n.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md transition cursor-pointer group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 mb-2">
                <FileText size={14} className="text-violet-500" />
                <span className="text-[11px] text-slate-400">{n.date}</span>
              </div>
              <button className="h-7 w-7 rounded-lg hover:bg-rose-50 text-slate-300 hover:text-rose-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <Trash2 size={13} />
              </button>
            </div>
            <h3 className="text-sm font-semibold text-slate-800">{n.title}</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.preview}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
