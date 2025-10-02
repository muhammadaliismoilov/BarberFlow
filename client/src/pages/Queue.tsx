import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import AppointmentDialog from "@/components/AppointmentDialog";
import { Badge } from "@/components/ui/badge";

export default function Queue() {
  const [dialogOpen, setDialogOpen] = useState(false);

  //todo: remove mock functionality
  const appointments = [
    {
      id: "1",
      customerName: "Alisher Karimov",
      service: "Soch olish",
      time: "10:00",
      status: "waiting",
    },
    {
      id: "2",
      customerName: "Bobur Umarov",
      service: "Soqol olish",
      time: "10:30",
      status: "in-progress",
    },
    {
      id: "3",
      customerName: "Sardor Ergashev",
      service: "Stilist xizmati",
      time: "11:00",
      status: "completed",
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
      waiting: { label: "Kutilmoqda", variant: "secondary" },
      "in-progress": { label: "Jarayonda", variant: "default" },
      completed: { label: "Yakunlangan", variant: "outline" },
    };
    const config = variants[status] || variants.waiting;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Navbat</h1>
        <Button onClick={() => setDialogOpen(true)} data-testid="button-add-appointment">
          <Plus className="h-4 w-4 mr-2" />
          Navbatga qo'shish
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {appointments.map((appointment) => (
          <Card
            key={appointment.id}
            className="p-6 hover-elevate"
            data-testid={`card-appointment-${appointment.id}`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{appointment.customerName}</h3>
                  <p className="text-sm text-muted-foreground">{appointment.service}</p>
                </div>
                {getStatusBadge(appointment.status)}
              </div>
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm text-muted-foreground">Vaqt</span>
                <span className="text-sm font-medium">{appointment.time}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <AppointmentDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
