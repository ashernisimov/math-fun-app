import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-12 py-8">
      <div className="container mx-auto px-4 text-center text-gray-600">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <Link href="/about">אודות</Link>
            <Link href="/contact">צור קשר</Link>
            <Link href="/privacy">מדיניות פרטיות</Link>
            <Link href="/terms">תנאי שימוש</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} התנ״ך של כלי הבינה. כל הזכויות שמורות.</p>
        <p className="text-sm mt-2">
            גילוי נאות: חלק מהקישורים באתר הינם קישורי שותפים.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
