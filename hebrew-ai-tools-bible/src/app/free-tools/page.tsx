import { getAllTools } from '@/lib/data-loader';
import ToolCard from '@/components/ToolCard';
import { Tool } from '@/lib/types';

export default function FreeToolsPage() {
  const allTools = getAllTools();
  const freeTools = allTools.filter(tool => tool.free_tier);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">כלים חינמיים</h1>
        <p className="text-xl text-gray-700">רשימה של כלים המציעים תוכנית חינמית לשימוש.</p>
      </header>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {freeTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
