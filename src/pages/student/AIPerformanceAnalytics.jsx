import { BarChart3, TrendingUp } from "lucide-react";
import Card from "./Card";
import GaugeRing from "./GaugeRing";

export default function AIPerformanceAnalytics() {
  return (
    <Card title="AI Performance Analytics" icon={BarChart3} action="This Semester">
      <div className="flex items-center gap-4">
        <GaugeRing value={3.65} max={4} label="3.65" sub="/ 4.00" color="#6C5DD3" />
        <div className="flex-1 space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <TrendingUp size={13} className="text-emerald-500" />
            <span className="text-slate-500">Learning trend: <b className="text-emerald-600">Improving</b></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-slate-500">Strong topics: <b className="text-slate-700">3</b></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            <span className="text-slate-500">Weak topics: <b className="text-slate-700">2</b></span>
          </div>
          <p className="text-slate-400 pt-1 border-t border-slate-50">
            Suggestion: focus more on DBMS &amp; Operating Systems
          </p>
        </div>
      </div>
    </Card>
  );
}
