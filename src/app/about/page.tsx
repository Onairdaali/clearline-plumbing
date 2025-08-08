export default function About() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            About ClearLine Plumbing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've been serving our community with professional plumbing services for over 15 years. 
            Our commitment to quality, reliability, and customer satisfaction sets us apart. 
            Licensed, bonded, and insured for your peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              ClearLine Plumbing was founded in 2009 with a simple mission: to provide reliable, 
              professional plumbing services that our customers can trust. What started as a small 
              family business has grown into one of the most trusted plumbing companies in the region.
            </p>
            <p className="text-gray-600 mb-4">
              Our team of licensed and certified plumbers brings years of experience to every job, 
              from simple repairs to complex installations. We pride ourselves on our attention to 
              detail, honest pricing, and commitment to customer satisfaction.
            </p>
            <p className="text-gray-600">
              Today, we serve both residential and commercial clients throughout Migori County and Awendo Constituency, 
              providing 24/7 emergency services and comprehensive plumbing solutions. Our fleet of 
              fully-equipped service vehicles ensures we're ready for any plumbing challenge.
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🏠</div>
              <h3 className="text-2xl font-bold mb-4">Family Owned & Operated</h3>
              <p className="text-gray-600">
                We treat every customer like family, providing the same level of care and attention 
                we would want for our own homes. Our values of integrity, quality, and reliability 
                guide everything we do.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Licenses & Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">📜</div>
              <h3 className="font-bold mb-2">Licensed Plumber</h3>
              <p className="text-gray-600">State certified and licensed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🛡️</div>
              <h3 className="font-bold mb-2">Fully Insured</h3>
              <p className="text-gray-600">Comprehensive liability coverage</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="font-bold mb-2">Bonded</h3>
              <p className="text-gray-600">Performance and payment bonds</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="font-bold mb-2">BBB Accredited</h3>
              <p className="text-gray-600">A+ rating with Better Business Bureau</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 