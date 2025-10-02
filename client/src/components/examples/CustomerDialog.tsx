import { useState } from 'react';
import CustomerDialog from '../CustomerDialog';
import { Button } from '@/components/ui/button';

export default function CustomerDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Mijoz qo'shish</Button>
      <CustomerDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
