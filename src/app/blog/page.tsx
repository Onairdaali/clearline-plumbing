import Link from 'next/link';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "How to Prevent Water Tank Leaks in Kenya's Climate",
      excerpt: "Learn essential tips to protect your water tank system during Kenya's rainy and dry seasons. Prevent costly water damage and ensure reliable water supply.",
      category: "Maintenance",
      date: "December 15, 2024",
      readTime: "5 min read",
      image: "💧"
    },
    {
      id: 2,
      title: "Solar Water Heater Installation Guide for Migori County",
      excerpt: "Discover the benefits of solar water heaters and how to choose the right system for your home in Migori County. Save money on energy bills.",
      category: "Water Heaters",
      date: "December 10, 2024",
      readTime: "4 min read",
      image: "☀️"
    },
    {
      id: 3,
      title: "DIY vs Professional Plumbing: When to Call Experts in Kenya",
      excerpt: "Understanding which plumbing issues you can handle yourself and when it's best to call a professional plumber in the Kenyan context.",
      category: "Tips",
      date: "December 5, 2024",
      readTime: "6 min read",
      image: "🔧"
    },
    {
      id: 4,
      title: "Water Conservation Tips for Kenyan Homes",
      excerpt: "Practical water conservation strategies for Kenyan households. Save water and reduce your utility bills with these simple tips.",
      category: "Water Conservation",
      date: "November 28, 2024",
      readTime: "7 min read",
      image: "💧"
    },
    {
      id: 5,
      title: "Common Causes of Clogged Drains in Kenyan Homes",
      excerpt: "Identify the most common causes of drain clogs in Kenyan households and learn preventive measures to keep your drains flowing smoothly.",
      category: "Drain Cleaning",
      date: "November 20, 2024",
      readTime: "5 min read",
      image: "🧹"
    },
    {
      id: 6,
      title: "Emergency Plumbing: What to Do Before We Arrive in Migori",
      excerpt: "Essential steps to take during plumbing emergencies in Migori County to minimize damage and keep your family safe.",
      category: "Emergency",
      date: "November 15, 2024",
      readTime: "4 min read",
      image: "🚨"
    }
  ];

  const categories = ["All", "Maintenance", "Water Heaters", "Tips", "Drain Cleaning", "Emergency", "Water Conservation"];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Plumbing Tips & Advice
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert advice, maintenance tips, and helpful information to keep your plumbing system 
            running smoothly and prevent costly repairs.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-6 py-2 rounded-full bg-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gray-100 p-8 text-center">
                <div className="text-4xl mb-4">{post.image}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-blue-600">{post.category}</span>
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{post.date}</span>
                  <Link 
                    href={`/blog/${post.id}`}
                    className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-blue-50 rounded-lg p-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Stay Updated with Plumbing Tips
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Get monthly tips and advice delivered to your inbox to keep your plumbing in top condition.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Need Professional Help?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            While these tips are helpful, some plumbing issues require professional expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Schedule Service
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