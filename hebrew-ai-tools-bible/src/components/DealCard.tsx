import { Deal } from '@/lib/types';
import Link from 'next/link';

interface DealCardProps {
  deal: Deal;
}

const DealCard: React.FC<DealCardProps> = ({ deal }) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm flex flex-col justify-between">
      <div>
        <h3 className="font-bold text-lg">{deal.title_he}</h3>
        <p className="text-gray-700 my-2">{deal.details_he}</p>
        {deal.coupon_code && (
          <p className="my-2">
            <span className="font-semibold">קוד קופון:</span>
            <code className="bg-gray-200 p-1 rounded-md ltr">{deal.coupon_code}</code>
          </p>
        )}
      </div>
      <div className="mt-4">
        <Link
          href={deal.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full text-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700"
        >
          קבל את המבצע
        </Link>
        <p className="text-xs text-gray-500 mt-2 text-center">
          בתוקף עד: {new Date(deal.valid_to).toLocaleDateString('he-IL')}
        </p>
      </div>
    </div>
  );
};

export default DealCard;
