import Link from 'next/link';

export default function Services() {
  const services = [
    {
      icon: "🚰",
      title: "Residential Plumbing",
      description: "Complete plumbing services for homes in Migori County including repairs, installations, and maintenance. From kitchen remodels to bathroom renovations, we handle all residential plumbing needs.",
      features: ["Faucet & Fixture Installation", "Pipe Repairs & Replacement", "Water Heater Services", "Bathroom Remodeling", "Kitchen Plumbing", "Sump Pump Installation", "Water Tank Installation"]
    },
    {
      icon: "🏢",
      title: "Commercial Plumbing",
      description: "Professional plumbing solutions for businesses, offices, and commercial properties in Awendo Constituency. We understand the unique needs of local businesses.",
      features: ["Restaurant Plumbing", "Office Building Systems", "Retail Store Plumbing", "Industrial Plumbing", "Multi-Unit Buildings", "Commercial Maintenance", "Hotel & Hospitality"]
    },
    {
      icon: "🚨",
      title: "Emergency Repairs",
      description: "24/7 emergency plumbing services for urgent repairs and critical issues throughout Migori County. Fast response times and immediate solutions when you need them most.",
      features: ["Burst Pipe Repairs", "Clogged Drains", "Water Leaks", "Sewer Line Issues", "No Hot Water", "Flooding Emergencies", "Water Tank Repairs"]
    },
    {
      icon: "🔧",
      title: "Installation Services",
      description: "New fixture installations, pipe work, and system upgrades for your property. We use quality materials and professional installation techniques suitable for local conditions.",
      features: ["New Construction", "Fixture Upgrades", "Pipe Installation", "System Upgrades", "Appliance Hookups", "Gas Line Installation", "Solar Water Heating"]
    },
    {
      icon: "🧹",
      title: "Drain Cleaning",
      description: "Professional drain cleaning and unclogging services using advanced equipment. We clear even the toughest clogs and restore proper drainage for homes and businesses.",
      features: ["Kitchen Drains", "Bathroom Drains", "Sewer Lines", "Hydro Jetting", "Video Inspection", "Preventive Maintenance", "Septic Tank Services"]
    },
    {
      icon: "🔍",
      title: "Inspections & Maintenance",
      description: "Comprehensive plumbing inspections and maintenance to prevent future issues. Regular maintenance saves money and prevents emergencies in our local climate.",
      features: ["Annual Inspections", "Preventive Maintenance", "Leak Detection", "Water Quality Testing", "System Diagnostics", "Maintenance Plans", "Water Conservation"]
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive plumbing solutions for residential and commercial properties. 
            From simple repairs to complex installations, we handle it all with professional 
            expertise and guaranteed workmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <span className="text-blue-600 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 rounded-lg p-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Why Choose Our Services?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl mb-3">⏰</div>
                <h3 className="text-xl font-bold mb-2">Fast Response</h3>
                <p className="text-gray-600">Quick response times for all service calls. Emergency service available 24/7.</p>
              </div>
              <div>
                <div className="text-4xl mb-3">💰</div>
                <h3 className="text-xl font-bold mb-2">Fair Pricing</h3>
                <p className="text-gray-600">Transparent, competitive pricing with no hidden fees. Free estimates available.</p>
              </div>
              <div>
                <div className="text-4xl mb-3">🛡️</div>
                <h3 className="text-xl font-bold mb-2">Guaranteed Work</h3>
                <p className="text-gray-600">All our work is guaranteed and insured. Your satisfaction is our priority.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact us today for a free consultation and quote on your plumbing needs. 
            No job is too big or too small for our experienced team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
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
      </div>
    </div>
  );
} 