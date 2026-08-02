import { BookOpen, ClipboardList, FileWarning, Sparkles, Target } from "lucide-react";
import Card from "./Card";

const items = [
  { title: "DBMS Normalization Notes", tag: "PDF · Based on your weak areas", icon: FileWarning },
  { title: "Data Structures – Advanced Trees", tag: "Video · 18 min", icon: BookOpen },
  { title: "Practice MCQs – OS", tag: "Quiz · 20 Questions", icon: ClipboardList },
  { title: "Suggested Learning Path", tag: "Personalized for you", icon: Target },
];

export default function AIRecommendations() {
  return (
    <Card title="AI Recommendations" icon={Sparkles} action="View All">
      <div className="space-y-3">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <it.icon size={15} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-700 leading-tight">{it.title}</p>
              <p className="text-[11px] text-slate-400">{it.tag}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
