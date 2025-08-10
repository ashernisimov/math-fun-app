import { getAllTools, getToolBySlug } from '@/lib/data-loader';
import { Tool } from '@/lib/types';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';

type Props = {
  params: {
    slug: string;
  };
};

// Generate metadata for the page
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    return {
      title: 'כלי לא נמצא',
    };
  }

  return {
    title: `${tool.name} | התנ״ך של כלי הבינה`,
    description: tool.description_he,
  };
}

// Generate static pages for all tools at build time
export async function generateStaticParams() {
  const tools = getAllTools();
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export default function ToolPage({ params }: Props) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <div className="flex items-center gap-6 mb-4">
          <img src={tool.logo_url} alt={`${tool.name} logo`} className="w-24 h-24 object-contain rounded-lg" />
          <div>
            <h1 className="text-4xl font-bold">{tool.name}</h1>
            <p className="text-lg text-gray-600">{tool.vendor}</p>
          </div>
        </div>
        <a
          href={tool.signup_link || tool.website_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg text-xl hover:bg-blue-700 transition-colors"
        >
          עבור לכלי
        </a>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <main className="md:col-span-2">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">תיאור</h2>
            <p className="text-lg leading-relaxed">{tool.description_he}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">שימושים נפוצים</h2>
            <ul className="list-disc list-inside space-y-2">
              {tool.use_cases_he.map((useCase, index) => (
                <li key={index} className="text-lg">{useCase}</li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">יתרונות וחסרונות</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-xl mb-2 text-green-600">יתרונות</h3>
                <ul className="list-disc list-inside space-y-1">
                  {tool.pros_he.map((pro, index) => <li key={index}>{pro}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2 text-red-600">חסרונות</h3>
                <ul className="list-disc list-inside space-y-1">
                  {tool.cons_he.map((con, index) => <li key={index}>{con}</li>)}
                </ul>
              </div>
            </div>
          </section>
        </main>

        <aside>
          <div className="border rounded-lg p-4 sticky top-8">
            <h3 className="font-bold text-xl mb-4">פרטים בקצרה</h3>
            <div className="space-y-3">
              <div>
                <strong>מודל תמחור:</strong> {tool.pricing_model}
              </div>
              <div>
                <strong>חינם?</strong> {tool.free_tier ? 'כן' : 'לא'}
                {tool.free_tier && <p className="text-sm text-gray-500">{tool.free_tier_limits}</p>}
              </div>
              <div>
                <strong>API?</strong> {tool.api_available ? 'כן' : 'לא'}
              </div>
              <div>
                <strong>קוד פתוח?</strong> {tool.open_source ? 'כן' : 'לא'}
              </div>
              <hr/>
              <div>
                <strong>תאריך אימות:</strong> {new Date(tool.verified_at).toLocaleDateString('he-IL')}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
