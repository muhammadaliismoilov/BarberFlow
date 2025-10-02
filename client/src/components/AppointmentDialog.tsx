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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AppointmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (appointment: any) => void;
}

export default function AppointmentDialog({ 
  open, 
  onOpenChange, 
  onSave 
}: AppointmentDialogProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    serviceName: "",
    date: "",
    amount: "",
  });

  const handleSave = () => {
    console.log("Saving appointment:", formData);
    onSave?.(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg" data-testid="dialog-appointment">
        <DialogHeader>
          <DialogTitle>Navbatga qo'shish</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="customer">Mijoz</Label>
            <Input
              id="customer"
              data-testid="input-appointment-customer"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              placeholder="Mijoz ismi"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="service">Xizmat</Label>
            <Select
              value={formData.serviceName}
              onValueChange={(value) => setFormData({ ...formData, serviceName: value })}
            >
              <SelectTrigger data-testid="select-appointment-service">
                <SelectValue placeholder="Xizmatni tanlang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="soch-olish">Soch olish</SelectItem>
                <SelectItem value="soqol">Soqol olish</SelectItem>
                <SelectItem value="stilist">Stilist xizmati</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Sana</Label>
            <Input
              id="date"
              type="date"
              data-testid="input-appointment-date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">Summa (so'm)</Label>
            <Input
              id="amount"
              type="number"
              data-testid="input-appointment-amount"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              placeholder="25000"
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
