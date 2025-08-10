"use client"; // This is required for using hooks like useState

import { useState, useEffect } from 'react';
import { getAllTools } from '@/lib/data-loader';
import ToolCard from '@/components/ToolCard';
import { Tool } from '@/lib/types';

// We fetch tools here in a way that works with "use client"
// This is a temporary solution. For a real app, you'd fetch data in a server component
// and pass it to a client component. But since getAllTools is sync, this is fine.
const allTools: Tool[] = getAllTools();

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTools, setFilteredTools] = useState<Tool[]>(allTools);

  useEffect(() => {
    const lowercasedQuery = searchTerm.toLowerCase();
    const filtered = allTools.filter((tool) => {
      return (
        tool.name.toLowerCase().includes(lowercasedQuery) ||
        tool.description_he.toLowerCase().includes(lowercasedQuery) ||
        tool.tags.some(tag => tag.toLowerCase().includes(lowercasedQuery))
      );
    });
    setFilteredTools(filtered);
  }, [searchTerm]);

  return (
    <main className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">התנ״ך של כלי הבינה</h1>
        <p className="text-xl text-gray-700">כל כלי הבינה המלאכותית במקום אחד.</p>
      </header>

      <section className="mb-12">
        <div className="max-w-2xl mx-auto">
          <input
            type="search"
            placeholder="חפש כלי, קטגוריה או שימוש..."
            className="w-full p-4 border rounded-full shadow-sm text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6 text-center">
          {searchTerm ? `תוצאות חיפוש עבור "${searchTerm}"` : 'כל הכלים'}
        </h2>
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">לא נמצאו כלים התואמים את החיפוש.</p>
        )}
      </section>
    </main>
  );
}
