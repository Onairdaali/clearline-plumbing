export default function AboutPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-4xl font-bold text-blue-800">About ClearLine Plumbing</h1>

      <p className="text-lg text-gray-700">
        At ClearLine Plumbing, we’ve proudly served homes and businesses with reliable, honest, and affordable plumbing services
        for over a decade. Based in your local community, our team of licensed professionals is committed to high-quality work and customer satisfaction.
      </p>

      <p className="text-lg text-gray-700">
        Whether it’s a leaky faucet, a complete bathroom remodel, or a late-night pipe burst, we respond with urgency and expertise.
        Our 24/7 emergency plumbing response means help is always a call away.
      </p>

      {/* Mission Statement */}
      <section className="bg-blue-50 border border-blue-100 p-4 rounded">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">Our Mission</h2>
        <p className="text-gray-700">
          To deliver peace of mind through professional plumbing, excellent customer service, and long-lasting solutions that
          protect your property and your comfort.
        </p>
      </section>

      {/* Core Values */}
      <section>
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">Our Core Values</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li> Integrity in every service</li>
          <li> Quality workmanship</li>
          <li> Prompt and dependable response</li>
          <li> Respect for your time, space, and budget</li>
        </ul>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center mt-8">
        <div>
          <p className="text-3xl font-bold text-blue-800">5+</p>
          <p className="text-sm text-gray-600">Years in Service</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-blue-800">500+</p>
          <p className="text-sm text-gray-600">Happy Clients</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-blue-800">24/7</p>
          <p className="text-sm text-gray-600">Emergency Support</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-blue-800">100%</p>
          <p className="text-sm text-gray-600">Satisfaction Guaranteed</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center mt-12">
        <a
          href="/contact"
          className="inline-block bg-blue-700 text-white px-6 py-3 rounded shadow hover:bg-blue-800 transition"
        >
          Get in Touch Today
        </a>
      </section>
    </main>
  );
}
