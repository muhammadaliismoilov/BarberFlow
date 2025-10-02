import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Edit, Trash2 } from "lucide-react";
import ServiceDialog from "@/components/ServiceDialog";

export default function Services() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  //todo: remove mock functionality
  const services = [
    {
      id: "1",
      name: "Soch olish",
      price: 25000,
      duration: 30,
    },
    {
      id: "2",
      name: "Soqol olish",
      price: 15000,
      duration: 15,
    },
    {
      id: "3",
      name: "Stilist xizmati",
      price: 50000,
      duration: 60,
    },
  ];

  const handleEdit = (service: any) => {
    setSelectedService(service);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    console.log("Deleting service:", id);
  };

  const handleAddNew = () => {
    setSelectedService(null);
    setDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Xizmatlar</h1>
        <Button onClick={handleAddNew} data-testid="button-add-service">
          <Plus className="h-4 w-4 mr-2" />
          Xizmat qo'shish
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card
            key={service.id}
            className="p-6 hover-elevate"
            data-testid={`card-service-${service.id}`}
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-1">{service.name}</h3>
                <p className="text-2xl font-bold text-chart-1">
                  {service.price.toLocaleString("uz-UZ")} so'm
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-sm text-muted-foreground">
                  {service.duration} daqiqa
                </span>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleEdit(service)}
                    data-testid={`button-edit-service-${service.id}`}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(service.id)}
                    data-testid={`button-delete-service-${service.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <ServiceDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        service={selectedService}
      />
    </div>
  );
}
