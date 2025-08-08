export default function Emergency() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-6">
            Emergency Plumbing Service
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't panic! We're here to help with your plumbing emergency 24/7. 
            Call us immediately for fast, reliable emergency service.
          </p>
        </div>

        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8 mb-12">
          <div className="text-center">
            <div className="text-6xl mb-4">🚨</div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Emergency Hotline
            </h2>
            <div className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
              0725 052 612
            </div>
            <p className="text-lg text-gray-700 mb-6">
              Available 24 hours a day, 7 days a week
            </p>
            <div className="bg-red-600 text-white px-8 py-4 rounded-lg inline-block">
              <p className="text-xl font-bold">Average Response Time: 30-60 minutes</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Common Emergency Situations
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="bg-red-100 p-2 rounded-lg">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Burst Pipes</h3>
                  <p className="text-gray-600">Immediate attention required to prevent water damage</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-100 p-2 rounded-lg">
                  <span className="text-2xl">🚿</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">No Hot Water</h3>
                  <p className="text-gray-600">Water heater issues affecting daily routines</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-100 p-2 rounded-lg">
                  <span className="text-2xl">🚽</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Sewer Backups</h3>
                  <p className="text-gray-600">Serious health and safety concerns</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-100 p-2 rounded-lg">
                  <span className="text-2xl">💦</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Major Leaks</h3>
                  <p className="text-gray-600">Active water leaks causing damage</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-100 p-2 rounded-lg">
                  <span className="text-2xl">🧹</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Severe Clogs</h3>
                  <p className="text-gray-600">Complete drainage blockage</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              What to Do Before We Arrive
            </h2>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">1. Turn Off Water Supply</h3>
                <p className="text-gray-600">Locate and turn off the main water valve to prevent further damage</p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">2. Clear the Area</h3>
                <p className="text-gray-600">Remove valuable items from the affected area</p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">3. Document Damage</h3>
                <p className="text-gray-600">Take photos for insurance purposes</p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">4. Don't Use Affected Fixtures</h3>
                <p className="text-gray-600">Avoid using plumbing fixtures that are causing issues</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Why Choose Our Emergency Service?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-xl font-bold mb-2">Fast Response</h3>
              <p className="text-gray-600">Quick response times, typically within 30-60 minutes</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">👨‍🔧</div>
              <h3 className="text-xl font-bold mb-2">Expert Technicians</h3>
              <p className="text-gray-600">Licensed and experienced emergency plumbers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🛠️</div>
              <h3 className="text-xl font-bold mb-2">Fully Equipped</h3>
              <p className="text-gray-600">All necessary tools and parts on our service vehicles</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 