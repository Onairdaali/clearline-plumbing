import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Professional Plumbing Services
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Trusted plumbing solutions for residential and commercial properties. 
                Available 24/7 for emergency repairs and maintenance. Serving Migori County and Awendo Constituency since 2009.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/contact" 
                  className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
                >
                  Get Free Quote
                </Link>
                <Link 
                  href="/emergency" 
                  className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors text-center"
                >
                  Emergency Service
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 rounded-lg p-8 backdrop-blur-sm">
                <div className="text-center">
                  <div className="text-6xl mb-4">🔧</div>
                  <h3 className="text-2xl font-bold mb-2">24/7 Emergency Service</h3>
                  <p className="text-blue-100">Call us anytime for urgent plumbing issues</p>
                  <div className="mt-4 text-3xl font-bold">0725 052 612</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive plumbing solutions for all your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🚰</div>
              <h3 className="text-xl font-bold mb-3">Residential Plumbing</h3>
              <p className="text-gray-600 mb-4">
                Complete plumbing services for homes including repairs, installations, and maintenance. 
                From kitchen remodels to bathroom renovations.
              </p>
              <Link href="/services" className="text-blue-600 hover:text-blue-800 font-semibold">
                Learn More →
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold mb-3">Commercial Plumbing</h3>
              <p className="text-gray-600 mb-4">
                Professional plumbing solutions for businesses, offices, and commercial properties. 
                Restaurant kitchens, office buildings, retail spaces.
              </p>
              <Link href="/services" className="text-blue-600 hover:text-blue-800 font-semibold">
                Learn More →
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🚨</div>
              <h3 className="text-xl font-bold mb-3">Emergency Repairs</h3>
              <p className="text-gray-600 mb-4">
                24/7 emergency plumbing services for urgent repairs and critical issues. 
                Average response time: 30-60 minutes.
              </p>
              <Link href="/emergency" className="text-red-600 hover:text-red-800 font-semibold">
                Emergency Service →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Don't Wait Until It's Too Late
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Regular maintenance and timely repairs can save you thousands in the long run. 
            Contact us today for professional plumbing services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Free Quote
            </Link>
            <Link 
              href="/emergency" 
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Emergency Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
