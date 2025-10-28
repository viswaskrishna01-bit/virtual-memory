import { SimulationMetrics } from "@/core/types";
import { Card } from "@/components/ui/card";
import { Activity, Target, TrendingUp, Zap } from "lucide-react";

interface StatsDashboardProps {
  metrics: SimulationMetrics;
  patternType: string;
}

export function StatsDashboard({ metrics, patternType }: StatsDashboardProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-error">
          <Activity className="w-4 h-4" />
          <span className="text-xs font-medium">Page Faults</span>
        </div>
        <div className="text-2xl font-bold">{metrics.pageFaults}</div>
        <div className="text-xs text-muted-foreground">
          {metrics.faultRate.toFixed(1)}% rate
        </div>
      </Card>

      <Card className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-success">
          <Target className="w-4 h-4" />
          <span className="text-xs font-medium">Page Hits</span>
        </div>
        <div className="text-2xl font-bold">{metrics.pageHits}</div>
        <div className="text-xs text-muted-foreground">
          {metrics.hitRate.toFixed(1)}% rate
        </div>
      </Card>

      <Card className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-info">
          <TrendingUp className="w-4 h-4" />
          <span className="text-xs font-medium">Efficiency</span>
        </div>
        <div className="text-2xl font-bold">{metrics.efficiency.toFixed(1)}%</div>
        <div className="text-xs text-muted-foreground">vs. Optimal</div>
      </Card>

      <Card className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-warning">
          <Zap className="w-4 h-4" />
          <span className="text-xs font-medium">Pattern</span>
        </div>
        <div className="text-lg font-bold capitalize">{patternType}</div>
        <div className="text-xs text-muted-foreground">Detected</div>
      </Card>
    </div>
  );
}
