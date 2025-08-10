import { getAllDeals } from '@/lib/data-loader';
import DealCard from '@/components/DealCard';

export default function DealsPage() {
  const allDeals = getAllDeals();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">מבצעים והנחות</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allDeals.map((deal) => (
          <DealCard key={deal.slug} deal={deal} />
        ))}
      </div>
    </div>
  );
}
