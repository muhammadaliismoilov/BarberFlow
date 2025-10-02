import StatsCard from '../StatsCard';
import { DollarSign } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="p-6">
      <StatsCard
        title="Kunlik daromad"
        value="25 000 so'm"
        icon={DollarSign}
        color="green"
      />
    </div>
  );
}
