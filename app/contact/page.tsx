export default function ContactPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-800 mb-6">Get in Touch</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border border-gray-300 rounded" />
        <textarea placeholder="Your Message" className="w-full p-3 border border-gray-300 rounded h-32"></textarea>
        <button type="submit" className="bg-blue-800 text-white px-6 py-2 rounded hover:bg-blue-700">Send Message</button>
      </form>

      <div className="mt-10">
        <p className="text-gray-700">📍 Address: 123 Plumbing St, Nairobi</p>
        <p className="text-gray-700">📞 Phone: +254 725 052 612</p>
        <p className="text-gray-700">✉️ Email: otienoj603@gmail.com</p>
      </div>
    </main>
  );
}
