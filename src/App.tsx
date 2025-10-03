import { useState } from 'react';
import { Instagram, Facebook, MessageCircle, Shield, TrendingUp, Home, Phone, Mail } from 'lucide-react';
import InsuranceSection from './InsuranceSection';
import MutualFundsSection from './MutualFundsSection';
import RealEstateSection from './RealEstateSection';

type Section = 'insurance' | 'mutual-funds' | 'real-estate';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('insurance');

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header with Business Name */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl sm:text-2xl font-bold text-center">
            Sai Ram Financial and Real Estate Solutions
          </h1>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Tab Navigation */}
            <div className="flex space-x-1 sm:space-x-2 flex-1 justify-center">
              <button
                onClick={() => setActiveSection('insurance')}
                className={`px-4 sm:px-6 py-2 rounded-t-lg font-medium transition-all duration-200 flex items-center gap-2 text-sm sm:text-base ${
                  activeSection === 'insurance'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Insurance</span>
              </button>
              <button
                onClick={() => setActiveSection('mutual-funds')}
                className={`px-4 sm:px-6 py-2 rounded-t-lg font-medium transition-all duration-200 flex items-center gap-2 text-sm sm:text-base ${
                  activeSection === 'mutual-funds'
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Mutual Funds</span>
                <span className="sm:hidden">Funds</span>
              </button>
              <button
                onClick={() => setActiveSection('real-estate')}
                className={`px-4 sm:px-6 py-2 rounded-t-lg font-medium transition-all duration-200 flex items-center gap-2 text-sm sm:text-base ${
                  activeSection === 'real-estate'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Real Estate</span>
                <span className="sm:hidden">Estate</span>
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 ml-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-pink-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/918185065069"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-green-600 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {activeSection === 'insurance' && <InsuranceSection />}
          {activeSection === 'mutual-funds' && <MutualFundsSection />}
          {activeSection === 'real-estate' && <RealEstateSection />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Business Info */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold mb-4 text-white">
                Sai Ram Financial and Real Estate Solutions
              </h3>
              <p className="text-gray-400 text-sm">
                Serving Hyderabad with trust, transparency, and over 18 years of experience.
              </p>
            </div>

            {/* Contact Info */}
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-4 text-white">Contact Us</h4>
              <div className="space-y-3">
                <a
                  href="tel:+918185065069"
                  className="flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>8185065069</span>
                </a>
                <a
                  href="mailto:venkatasaid73@gmail.com"
                  className="flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">venkatasaid73@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="text-center md:text-right">
              <h4 className="text-lg font-semibold mb-4 text-white">Follow Us</h4>
              <div className="flex justify-center md:justify-end gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/918185065069"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm text-gray-400">
              Copyright © 2025 Sai Ram Financial and Real Estate Solutions. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
