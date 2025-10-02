import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ServiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (service: any) => void;
  service?: any;
}

export default function ServiceDialog({ 
  open, 
  onOpenChange, 
  onSave,
  service 
}: ServiceDialogProps) {
  const [formData, setFormData] = useState({
    name: service?.name || "",
    price: service?.price || "",
    duration: service?.duration || "",
  });

  const handleSave = () => {
    console.log("Saving service:", formData);
    onSave?.(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg" data-testid="dialog-service">
        <DialogHeader>
          <DialogTitle>{service ? "Xizmatni tahrirlash" : "Yangi xizmat qo'shish"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="service-name">Xizmat nomi</Label>
            <Input
              id="service-name"
              data-testid="input-service-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Soch olish"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Narxi (so'm)</Label>
            <Input
              id="price"
              type="number"
              data-testid="input-service-price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="25000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="duration">Davomiyligi (daqiqa)</Label>
            <Input
              id="duration"
              type="number"
              data-testid="input-service-duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="30"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel">
            Bekor qilish
          </Button>
          <Button onClick={handleSave} data-testid="button-save">
            Saqlash
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
