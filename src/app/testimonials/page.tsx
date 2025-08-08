export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Akinyi",
      location: "Awendo Town",
      rating: 5,
      text: "ClearLine Plumbing saved us from a major disaster when our water tank burst. They arrived within 30 minutes and had everything fixed quickly. Professional, courteous, and reasonably priced.",
      service: "Emergency Water Tank Repair"
    },
    {
      id: 2,
      name: "Michael Odhiambo",
      location: "Migori Town",
      rating: 5,
      text: "We've been using ClearLine for all our commercial plumbing needs for over 5 years. Their team is reliable, professional, and always gets the job done right the first time.",
      service: "Commercial Plumbing Maintenance"
    },
    {
      id: 3,
      name: "Jane Atieno",
      location: "Rongo",
      rating: 5,
      text: "The team at ClearLine completely renovated our bathroom plumbing. They were clean, efficient, and the work is beautiful. Highly recommend their services!",
      service: "Bathroom Renovation"
    },
    {
      id: 4,
      name: "David Ochieng",
      location: "Uriri",
      rating: 5,
      text: "When our restaurant had a major plumbing issue during dinner service, ClearLine came to the rescue immediately. They fixed the problem quickly and got us back in business.",
      service: "Emergency Commercial Repair"
    },
    {
      id: 5,
      name: "Lucy Wanjiku",
      location: "Nyatike",
      rating: 5,
      text: "ClearLine installed a new solar water heater for us. The installation was smooth, the price was fair, and we're saving money on our energy bills. Great service!",
      service: "Solar Water Heater Installation"
    },
    {
      id: 6,
      name: "Robert Otieno",
      location: "Kuria West",
      rating: 5,
      text: "Managing multiple properties requires reliable contractors. ClearLine has never let us down. They respond quickly to emergencies and provide excellent preventive maintenance.",
      service: "Property Management Services"
    }
  ];

  const renderStars = (rating: number) => {
    return "⭐".repeat(rating);
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Customer Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say 
            about their experience with ClearLine Plumbing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-lg mr-2">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
                <p className="text-sm text-blue-600 font-medium">{testimonial.service}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 rounded-lg p-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Our Customer Satisfaction
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                <h3 className="text-lg font-semibold mb-2">Satisfaction Rate</h3>
                <p className="text-gray-600">Based on customer feedback</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                <h3 className="text-lg font-semibold mb-2">Happy Customers</h3>
                <p className="text-gray-600">Served this year alone</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">4.9/5</div>
                <h3 className="text-lg font-semibold mb-2">Average Rating</h3>
                <p className="text-gray-600">Across all platforms</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Ready to Experience Our Service?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join our satisfied customers and experience the ClearLine difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Free Quote
            </a>
            <a 
              href="/emergency" 
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Emergency Service
            </a>
          </div>
        </div>
      </div>
    </div>
  );
} 