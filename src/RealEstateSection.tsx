import { Home, Building2, Key, MapPin, CheckCircle, Heart } from 'lucide-react';
import ContactForm from './ContactForm';

export default function RealEstateSection() {
  const properties = [
    {
      title: "Residential Plots",
      location: "Bachupally, Hyderabad",
      icon: MapPin,
      description: "Prime residential plots in developing areas"
    },
    {
      title: "Luxury Apartments",
      location: "Gachibowli, Hyderabad",
      icon: Building2,
      description: "Modern apartments with premium amenities"
    },
    {
      title: "Independent Houses",
      location: "Kompally, Hyderabad",
      icon: Home,
      description: "Spacious villas for comfortable family living"
    },
    {
      title: "Commercial Spaces",
      location: "Kukatpally, Hyderabad",
      icon: Building2,
      description: "Strategic locations for business growth"
    },
    {
      title: "Investment Properties",
      location: "Miyapur, Hyderabad",
      icon: Key,
      description: "High-return investment opportunities"
    },
    {
      title: "Gated Communities",
      location: "Nizampet, Hyderabad",
      icon: Home,
      description: "Secure living with modern facilities"
    }
  ];

  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6 animate-pulse">
          <Home className="w-10 h-10 text-blue-500" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
          Real Estate Services
        </h1>
        <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 sm:p-12 shadow-lg mb-8">
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
          Your trusted partner for real estate solutions in Hyderabad, dedicated to <span className="font-semibold text-blue-600">D. Venkata Naga Sai Rama Rao</span>. Since <span className="font-bold">2006</span>, we have been helping families and individuals find their perfect plots, flats, and investment properties across Hyderabad. Whether you're looking to buy your dream home, invest in property, or sell your current asset, we\'re here to guide you through every step with <span className="font-bold">over 18 years of trusted expertise</span>.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8">
          With deep local market knowledge and a commitment to personalized service, we help you navigate Hyderabad's dynamic real estate landscape. From residential apartments and independent houses to commercial properties and investment opportunities, we provide comprehensive support tailored to your needs. Our service is built on <span className="font-semibold">trust, transparency, and complete customer satisfaction</span>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 duration-200 border-t-4 border-blue-500">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <CheckCircle className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">18+ Years Trust</h3>
            <p className="text-gray-600 text-sm text-center">
              Nearly two decades of dedicated service and proven expertise in Hyderabad real estate
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 duration-200 border-t-4 border-blue-500">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Heart className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Transparency</h3>
            <p className="text-gray-600 text-sm text-center">
              Complete honesty in every transaction with no hidden costs or surprises
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 duration-200 border-t-4 border-blue-500">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Key className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Your Dream Home</h3>
            <p className="text-gray-600 text-sm text-center">
              Dedicated to helping you find the perfect property that matches your vision
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-blue-500 mb-6">
          <p className="text-lg font-semibold text-gray-900 mb-2">
            Service Highlight
          </p>
          <p className="text-gray-700">
            We provide <span className="font-bold text-blue-500">personalized real estate services within Hyderabad</span> on our own. Our hands-on approach ensures you receive dedicated attention, honest advice, and support throughout your real estate journey. We're committed to helping you make informed decisions in one of India's fastest-growing real estate markets.
          </p>
        </div>

        <div className="bg-blue-500 text-white rounded-xl p-6 shadow-md">
          <p className="text-sm font-semibold mb-2">A Journey of Experience</p>
          <p className="text-sm leading-relaxed">
            With a rich background in hostel management, pharmaceuticals, and construction industries, our founder returned to his passion for real estate in 2006. This diverse experience brings unique insights and a comprehensive approach to property solutions, ensuring you receive the best guidance for your real estate investments.
          </p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Featured Properties in Hyderabad</h2>
        <p className="text-center text-gray-600 mb-8">Explore our curated selection of properties across prime locations</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 h-48 flex items-center justify-center relative overflow-hidden">
                <property.icon className="w-24 h-24 text-white opacity-90" />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full">
                  <span className="text-xs font-bold text-blue-600">Hyderabad</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <p className="text-sm text-gray-600">{property.location}</p>
                </div>
                <p className="text-gray-700 text-sm mb-4">{property.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 font-semibold text-sm">View Details</span>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6 text-center text-white">
          <p className="text-lg font-semibold mb-2">Looking for Something Specific?</p>
          <p className="text-sm">Contact us to discuss your unique property requirements. We have extensive connections across Hyderabad and can help you find exactly what you're looking for.</p>
        </div>
      </div>
    </div>
  );
}
