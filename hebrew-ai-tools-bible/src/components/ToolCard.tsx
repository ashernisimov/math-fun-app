import { Tool } from '@/lib/types';
import Link from 'next/link';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/tool/${tool.slug}`} className="flex items-center gap-4">
        <img src={tool.logo_url} alt={`${tool.name} logo`} className="w-16 h-16 object-contain" />
        <div>
          <h3 className="font-bold text-lg">{tool.name}</h3>
          <p className="text-sm text-gray-600">{tool.description_he.substring(0, 100)}...</p>
        </div>
      </Link>
    </div>
  );
};

export default ToolCard;
