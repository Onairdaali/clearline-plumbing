export default function Gallery() {
  const projects = [
    {
      id: 1,
      title: "Kitchen Remodel",
      description: "Complete kitchen plumbing renovation with modern fixtures and stainless steel appliances. Updated sink, dishwasher, and garbage disposal installation.",
      category: "Residential",
      image: "/images/kitchen-remodel.jpg",
      placeholder: "🏠"
    },
    {
      id: 2,
      title: "Bathroom Installation",
      description: "Full bathroom installation with luxury fixtures including rain shower, freestanding tub, and dual vanity. Custom tile work and modern plumbing.",
      category: "Residential",
      image: "/images/bathroom-installation.jpg",
      placeholder: "🚿"
    },
    {
      id: 3,
      title: "Commercial Office",
      description: "Multi-floor office building plumbing system with ADA-compliant restrooms, break room facilities, and maintenance access points.",
      category: "Commercial",
      image: "/images/commercial-office.jpg",
      placeholder: "🏢"
    },
    {
      id: 4,
      title: "Restaurant Kitchen",
      description: "Complete restaurant kitchen plumbing setup with commercial-grade equipment, grease traps, and food prep stations. Health code compliant.",
      category: "Commercial",
      image: "/images/restaurant-kitchen.jpg",
      placeholder: "🍽️"
    },
    {
      id: 5,
      title: "Water Heater Replacement",
      description: "Tankless water heater installation with energy-efficient technology. Includes new piping, venting, and electrical connections.",
      category: "Residential",
      image: "/images/water-heater.jpg",
      placeholder: "🔥"
    },
    {
      id: 6,
      title: "Drain Cleaning",
      description: "Professional drain cleaning and maintenance using hydro-jetting technology. Cleared severe clogs and restored proper drainage.",
      category: "Maintenance",
      image: "/images/drain-cleaning.jpg",
      placeholder: "🧹"
    },
    {
      id: 7,
      title: "Pipe Repair",
      description: "Emergency pipe repair and replacement using modern materials. Fixed burst pipes and prevented water damage to property.",
      category: "Emergency",
      image: "/images/pipe-repair.jpg",
      placeholder: "🔧"
    },
    {
      id: 8,
      title: "Sewer Line Installation",
      description: "New sewer line installation for residential property using trenchless technology. Minimal disruption to landscaping.",
      category: "Residential",
      image: "/images/sewer-line.jpg",
      placeholder: "🚽"
    },
    {
      id: 9,
      title: "Industrial Plumbing",
      description: "Large-scale industrial plumbing system for manufacturing facility. Includes process water, waste management, and safety systems.",
      category: "Commercial",
      image: "/images/industrial-plumbing.jpg",
      placeholder: "🏭"
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Work Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a look at some of our recent plumbing projects. From residential renovations 
            to commercial installations, we take pride in every job we complete.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gray-100 p-12 text-center relative">
                {/* Placeholder for actual image */}
                <div className="text-6xl mb-4">{project.placeholder}</div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-200 opacity-20"></div>
                <div className="absolute bottom-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
                  {project.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm">{project.description}</p>
                <div className="mt-4 text-xs text-gray-500">
                  📸 Click to view full project
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-blue-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Contact us today to discuss your plumbing needs and get a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Get Free Quote
              </a>
              <a 
                href="/services" 
                className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 