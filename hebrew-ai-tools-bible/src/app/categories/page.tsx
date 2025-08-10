import { getAllTools } from '@/lib/data-loader';
import Link from 'next/link';

export default function CategoriesPage() {
  const tools = getAllTools();
  const allCategories = tools.flatMap(tool => tool.categories);
  const uniqueCategories = [...new Set(allCategories)];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">קטגוריות</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {uniqueCategories.map(category => (
          <Link
            key={category}
            href={`/category/${category}`} // This will be a dynamic page created later
            className="block p-6 bg-white border rounded-lg shadow-sm hover:bg-gray-50 text-center font-semibold"
          >
            {category}
          </Link>
        ))}
      </div>
    </div>
  );
}
