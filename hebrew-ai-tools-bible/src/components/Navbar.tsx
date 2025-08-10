import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            התנ״ך של כלי הבינה
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/categories" className="text-gray-700 hover:text-blue-600">קטגוריות</Link>
            <Link href="/deals" className="text-gray-700 hover:text-blue-600">מבצעים</Link>
            <Link href="/free-tools" className="text-gray-700 hover:text-blue-600">כלים חינמיים</Link>
            <Link href="/submit-tool" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">הגשת כלי</Link>
          </div>
          <div className="md:hidden">
            {/* Mobile menu button can be added here */}
            <button className="text-gray-700">תפריט</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
