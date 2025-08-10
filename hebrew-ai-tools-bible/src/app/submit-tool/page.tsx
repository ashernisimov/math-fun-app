const SubmitToolPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">הגשת כלי חדש</h1>
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <div className="bg-yellow-100 border-r-4 border-yellow-500 text-yellow-700 p-4 mb-6" role="alert">
          <p className="font-bold">שימו לב</p>
          <p>טופס זה הוא להדגמה בלבד. הגשות אינן נשמרות כרגע. בעתיד, טופס זה ישלח כלים חדשים לבדיקה ואישור על ידי צוות האתר.</p>
        </div>
        <form className="space-y-6">
          <div>
            <label htmlFor="toolName" className="block text-sm font-medium text-gray-700">שם הכלי</label>
            <input type="text" id="toolName" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700">אתר אינטרנט</label>
            <input type="url" id="website" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">תיאור קצר</label>
            <textarea id="description" rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400" disabled>
            שלח לבדיקה
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitToolPage;
