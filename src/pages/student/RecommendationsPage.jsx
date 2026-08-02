import { Sparkles, BookOpen, ClipboardList, FileWarning, Target, Video, FileText, Brain } from "lucide-react";
import Card from "./Card";

const categories = [
  {
    title: "Based on Your Weak Areas",
    items: [
      { name: "DBMS Normalization Notes", type: "PDF", icon: FileText },
      { name: "Indexing & Query Optimization", type: "Video", icon: Video },
      { name: "Practice ER Diagrams", type: "Interactive", icon: Brain },
    ],
  },
  {
    title: "Recommended for You",
    items: [
      { name: "Data Structures – Advanced Trees", type: "Video · 18 min", icon: Video },
      { name: "Practice MCQs – Operating Systems", type: "Quiz · 20 Qs", icon: ClipboardList },
      { name: "Computer Networks Crash Course", type: "Video · 45 min", icon: Video },
    ],
  },
  {
    title: "Learning Path",
    items: [
      { name: "Complete DSA in 30 Days", type: "Personalized Plan", icon: Target },
      { name: "DBMS Mastery Path", type: "Personalized Plan", icon: Target },
      { name: "AI/ML Fundamentals", type: "Personalized Plan", icon: Brain },
    ],
  },
];

export default function RecommendationsPage() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={16} className="text-violet-500" />
        <p className="text-xs text-slate-400">AI-powered personalized recommendations based on your performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <Card key={cat.title} title={cat.title} icon={Sparkles}>
            <div className="space-y-3">
              {cat.items.map((it) => (
                <div key={it.name} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition cursor-pointer">
                  <div className="h-8 w-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                    <it.icon size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 leading-tight">{it.name}</p>
                    <p className="text-[11px] text-slate-400">{it.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
