import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: "green" | "orange" | "blue" | "teal";
}

export default function StatsCard({ title, value, icon: Icon, color }: StatsCardProps) {
  const colorClasses = {
    green: "border-l-chart-2 bg-chart-2/10",
    orange: "border-l-chart-3 bg-chart-3/10",
    blue: "border-l-chart-1 bg-chart-1/10",
    teal: "border-l-teal-500 bg-teal-500/10",
  };

  const iconColorClasses = {
    green: "text-chart-2",
    orange: "text-chart-3",
    blue: "text-chart-1",
    teal: "text-teal-500",
  };

  return (
    <Card className={`p-6 border-l-4 ${colorClasses[color]}`} data-testid={`card-stats-${title.toLowerCase()}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <p className="text-4xl font-semibold tabular-nums">{value}</p>
        </div>
        <div className={`rounded-full p-3 ${colorClasses[color]}`}>
          <Icon className={`h-6 w-6 ${iconColorClasses[color]}`} />
        </div>
      </div>
    </Card>
  );
}
