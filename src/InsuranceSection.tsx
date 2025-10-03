import { Shield, Heart, Users, DollarSign, Handshake, CheckCircle } from 'lucide-react';
import ContactForm from './ContactForm';

export default function InsuranceSection() {
  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6 animate-pulse">
          <Shield className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
          Insurance Solutions
        </h1>
        <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 sm:p-12 shadow-lg mb-8">
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
          Welcome to comprehensive insurance services dedicated to <span className="font-semibold text-blue-700">D. Venkata Naga Sai Rama Rao</span>. Understanding the importance of health and life insurance is essential for protecting your loved ones and securing your financial future. With over <span className="font-bold">18 years of experience</span> serving families and individuals, we provide peace of mind through reliable coverage.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
          Health insurance shields you from unexpected medical expenses, while life insurance ensures your family's financial stability even in your absence. Our insurance solutions are designed to safeguard your family, health, assets, and future against life's uncertainties. We combine <span className="font-semibold">trust, transparency, and financial knowledge</span> to deliver customer-first service.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 duration-200">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Heart className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Health Insurance</h3>
            <p className="text-gray-600 text-sm text-center">
              Comprehensive medical coverage for you and your family's wellbeing
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 duration-200">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Life Insurance</h3>
            <p className="text-gray-600 text-sm text-center">
              Secure your family's future with reliable life coverage
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 duration-200">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Asset Protection</h3>
            <p className="text-gray-600 text-sm text-center">
              Vehicle and property insurance for complete peace of mind
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-blue-600 mb-6">
          <p className="text-lg font-semibold text-gray-900 mb-2">
            Partnership Highlight
          </p>
          <p className="text-gray-700">
            We are proud to partner with <span className="font-bold text-blue-600">TATA Insurance</span>, one of India's most trusted insurance providers. This partnership enables us to offer you reliable, comprehensive coverage backed by decades of expertise and commitment to customer satisfaction.
          </p>
        </div>

        <div className="bg-blue-600 text-white rounded-xl p-6 shadow-md">
          <p className="text-sm font-semibold mb-2">About Our Founder</p>
          <p className="text-sm leading-relaxed">
            With a diverse background spanning hostel management, pharmaceuticals, and construction, our founder returned to his true passion in financial services. Since 2006, he has been dedicated to helping customers with comprehensive financial solutions, now extending expert guidance in health and life insurance.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 sm:p-12 shadow-lg mb-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <DollarSign className="w-9 h-9 text-green-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Loan Solutions
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto mb-6"></div>
        </div>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          Beyond insurance, we provide comprehensive loan solutions to help you achieve your financial goals. Whether you need funds for home purchase, business expansion, education, or personal needs, we offer expert guidance and financial assistance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-600">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Handshake className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Personal & Business Loans</h3>
                <p className="text-gray-600 text-sm">
                  Flexible loan options tailored to your personal or business requirements with competitive interest rates
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-600">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Home & Property Loans</h3>
                <p className="text-gray-600 text-sm">
                  Specialized home loan assistance to help you purchase your dream property in Hyderabad
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow-md text-center">
          <p className="text-lg font-semibold mb-2">Complete Financial Support</p>
          <p className="text-sm leading-relaxed">
            With 18+ years of financial expertise, we guide you through the entire loan process - from application to approval - ensuring transparency, competitive rates, and customer satisfaction every step of the way.
          </p>
        </div>
      </div>

      <ContactForm section="Insurance & Loans" accentColor="text-blue-600" />
    </div>
  );
}
