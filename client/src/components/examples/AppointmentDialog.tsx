import { useState } from 'react';
import AppointmentDialog from '../AppointmentDialog';
import { Button } from '@/components/ui/button';

export default function AppointmentDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Navbatga qo'shish</Button>
      <AppointmentDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
