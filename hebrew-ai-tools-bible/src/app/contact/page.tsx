export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-4xl font-bold mb-4">צור קשר</h1>
      <div className="prose prose-lg text-right max-w-none">
        <p>
          נשמח לשמוע מכם! אם יש לכם שאלות, הצעות, או מצאתם טעות, אנא פנו אלינו.
        </p>
        <p>
          הדרך הטובה ביותר ליצור קשר היא באמצעות שליחת דואר אלקטרוני לכתובת:
        </p>
        <p>
          <a href="mailto:contact@example.com">contact@example.com</a>
        </p>
        <p>
          אנו עושים את מירב המאמצים לענות לכל הפניות תוך 48 שעות.
        </p>
      </div>
    </div>
  );
}
