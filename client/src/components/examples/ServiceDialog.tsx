import { useState } from 'react';
import ServiceDialog from '../ServiceDialog';
import { Button } from '@/components/ui/button';

export default function ServiceDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Xizmat qo'shish</Button>
      <ServiceDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
