import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Reports() {
  //todo: remove mock functionality
  const weeklyStats = [
    { day: "Dushanba", revenue: 125000, customers: 8 },
    { day: "Seshanba", revenue: 145000, customers: 10 },
    { day: "Chorshanba", revenue: 98000, customers: 6 },
    { day: "Payshanba", revenue: 156000, customers: 11 },
    { day: "Juma", revenue: 187000, customers: 13 },
    { day: "Shanba", revenue: 203000, customers: 15 },
    { day: "Yakshanba", revenue: 98000, customers: 7 },
  ];

  const totalRevenue = weeklyStats.reduce((sum, day) => sum + day.revenue, 0);
  const totalCustomers = weeklyStats.reduce((sum, day) => sum + day.customers, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Hisobotlar</h1>
        <Button variant="outline" data-testid="button-download-report">
          <Download className="h-4 w-4 mr-2" />
          Yuklab olish
        </Button>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Sana oralig'i</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date">Boshlanish sanasi</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="start-date"
                  type="date"
                  className="pl-10"
                  data-testid="input-start-date"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">Tugash sanasi</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="end-date"
                  type="date"
                  className="pl-10"
                  data-testid="input-end-date"
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-sm text-muted-foreground mb-2">Jami daromad</h3>
          <p className="text-3xl font-semibold tabular-nums">
            {totalRevenue.toLocaleString("uz-UZ")} so'm
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm text-muted-foreground mb-2">Jami mijozlar</h3>
          <p className="text-3xl font-semibold tabular-nums">{totalCustomers}</p>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Haftalik statistika</h2>
        <div className="space-y-3">
          {weeklyStats.map((stat, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-md bg-muted/50"
              data-testid={`stat-day-${index}`}
            >
              <span className="font-medium">{stat.day}</span>
              <div className="flex gap-8">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Daromad</p>
                  <p className="font-semibold tabular-nums">
                    {stat.revenue.toLocaleString("uz-UZ")} so'm
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Mijozlar</p>
                  <p className="font-semibold tabular-nums">{stat.customers}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
