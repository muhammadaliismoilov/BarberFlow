import { DollarSign, AlertCircle, Users, CheckCircle } from "lucide-react";
import StatsCard from "@/components/StatsCard";

export default function Dashboard() {
  //todo: remove mock functionality
  const stats = [
    {
      title: "Kunlik daromad",
      value: "25 000 so'm",
      icon: DollarSign,
      color: "green" as const,
    },
    {
      title: "O'tkazib qarz",
      value: "25 000 so'm",
      icon: AlertCircle,
      color: "orange" as const,
    },
    {
      title: "Jami mijozlar",
      value: "1",
      icon: Users,
      color: "blue" as const,
    },
    {
      title: "Yakunlangan",
      value: "1",
      icon: CheckCircle,
      color: "teal" as const,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Kunlik hisobot</h1>
        <p className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString("uz-UZ", { 
            year: "numeric", 
            month: "long", 
            day: "numeric" 
          })}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>
    </div>
  );
}
