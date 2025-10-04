import { TrendingUp, ArrowUpCircle, PiggyBank, BarChart3, CheckCircle } from 'lucide-react';
import ContactForm from './ContactForm';

export default function MutualFundsSection() {
  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 animate-pulse">
          <TrendingUp className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
          Mutual Funds Investment
        </h1>
        <div className="w-24 h-1 bg-green-600 mx-auto mb-8"></div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 sm:p-12 shadow-lg mb-8">
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
          Start your journey toward financial growth with expert mutual fund investment services dedicated to <span className="font-semibold text-green-700">D. Venkata Naga Sai Rama Rao</span>. Building wealth and achieving your financial goals requires smart investment strategies and professional guidance backed by <span className="font-bold">over 18 years of experience</span> in financial services.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8">
          Through our collaboration with <span className="font-bold text-green-600">Funds India</span>, we provide access to a comprehensive range of mutual fund schemes. Our approach focuses on Systematic Investment Plans (SIPs), portfolio diversification, and safe investing strategies tailored to your risk appetite, investment horizon, and financial objectives. With a foundation built on <span className="font-semibold">trust, transparency, and customer-first service</span>, we guide you every step of the way.
        </p>

        <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Your Wealth Growth Journey</h2>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <PiggyBank className="w-10 h-10 text-green-600" />
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-900">Start Small</p>
                <p className="text-sm text-gray-600">Begin with SIPs</p>
              </div>
            </div>

            <div className="hidden md:block flex-1 h-1 bg-gradient-to-r from-green-300 to-green-500 relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <ArrowUpCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="w-24 h-24 bg-green-200 rounded-full flex items-center justify-center">
                <BarChart3 className="w-12 h-12 text-green-600" />
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-900">Diversify</p>
                <p className="text-sm text-gray-600">Spread your risk</p>
              </div>
            </div>

            <div className="hidden md:block flex-1 h-1 bg-gradient-to-r from-green-500 to-green-700 relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <ArrowUpCircle className="w-6 h-6 text-green-700" />
              </div>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="w-28 h-28 bg-green-600 rounded-full flex items-center justify-center animate-pulse">
                <TrendingUp className="w-14 h-14 text-white" />
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-900">Grow Wealth</p>
                <p className="text-sm text-gray-600">Achieve your goals</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-lg text-gray-700 italic">
              "Like a plant that grows into a strong tree, your investments grow into substantial wealth over time."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 duration-200">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <PiggyBank className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">SIP Investments</h3>
            <p className="text-gray-600 text-sm text-center">
              Start small with systematic investment plans and build wealth consistently
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 duration-200">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Diversification</h3>
            <p className="text-gray-600 text-sm text-center">
              Spread investments across equity, debt, and hybrid funds for balanced growth
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 duration-200">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Safe Investing</h3>
            <p className="text-gray-600 text-sm text-center">
              Professional guidance ensuring secure and informed investment decisions
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-600 mb-6">
          <p className="text-lg font-semibold text-gray-900 mb-2">
            Collaboration Highlight
          </p>
          <p className="text-gray-700">
            We collaborate with <span className="font-bold text-green-600">Funds India</span>, a leading investment platform that provides access to thousands of mutual fund schemes. This partnership ensures you receive cutting-edge investment tools, expert research, and seamless portfolio management.
          </p>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow-md">
          <p className="text-sm font-semibold mb-2">Comprehensive Financial Expertise</p>
          <p className="text-sm leading-relaxed">
            Our founder brings diverse experience from hostel management, pharmaceuticals, and construction industries, now focused on providing complete financial solutions. Beyond mutual funds, we also offer loan support services to help you achieve your financial goals with confidence and security.
          </p>
        </div>
      </div>
      <ContactForm section="Mutual Funds" accentColor="text-green-600" />
    </div>
  );
}
