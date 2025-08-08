'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqs = [
    {
      id: 1,
      question: "What areas in Migori County do you serve?",
      answer: "We serve the entire Migori County including Awendo Constituency, Migori Town, Rongo, Uriri, Nyatike, Kuria West, and all surrounding areas. Contact us to confirm if we service your specific location."
    },
    {
      id: 2,
      question: "Do you offer emergency services?",
      answer: "Yes! We provide 24/7 emergency plumbing services. Call our emergency hotline at 0725 052 612 for urgent repairs like burst pipes, major leaks, or sewer backups."
    },
    {
      id: 3,
      question: "Are you licensed and insured?",
      answer: "Absolutely. We are fully licensed, bonded, and insured. Our team consists of certified plumbers with years of experience in residential and commercial plumbing in Kenya."
    },
    {
      id: 4,
      question: "Do you provide free estimates?",
      answer: "Yes, we offer free estimates for most plumbing projects. We'll assess your needs and provide a detailed, transparent quote with no hidden fees."
    },
    {
      id: 5,
      question: "What types of plumbing services do you offer?",
      answer: "We offer comprehensive plumbing services including repairs, installations, maintenance, drain cleaning, water heater services, solar water heating, and both residential and commercial plumbing solutions."
    },
    {
      id: 6,
      question: "How quickly can you respond to emergency calls?",
      answer: "Our average response time for emergency calls is 30-60 minutes within Migori County. We prioritize emergency situations and have technicians on call 24/7."
    },
    {
      id: 7,
      question: "Do you work on weekends?",
      answer: "Yes, we work Saturdays from 9:00 AM to 4:00 PM for regular services, and we're available 24/7 for emergency repairs including Sundays."
    },
    {
      id: 8,
      question: "What payment methods do you accept?",
      answer: "We accept cash, M-Pesa, bank transfers, and all major payment methods. We also offer flexible payment options for larger projects. Payment is due upon completion of work."
    },
    {
      id: 9,
      question: "Do you offer warranties on your work?",
      answer: "Yes, we stand behind all our work with a satisfaction guarantee. We also offer warranties on parts and labor for most installations and repairs."
    },
    {
      id: 10,
      question: "Can you help with both residential and commercial properties?",
      answer: "Yes, we specialize in both residential and commercial plumbing. From single-family homes to large office buildings and restaurants in Migori County, we have the expertise to handle any project."
    }
  ];

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our plumbing services. 
            If you don't see what you're looking for, feel free to contact us directly.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-800 pr-4">
                    {faq.question}
                  </h3>
                  <span className="text-blue-600 text-xl font-bold">
                    {openItems.includes(faq.id) ? '−' : '+'}
                  </span>
                </button>
                {openItems.includes(faq.id) && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-blue-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Our team is here to help! Contact us for personalized assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Contact Us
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
    </div>
  );
} 