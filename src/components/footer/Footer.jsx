import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineSparkles } from 'react-icons/hi';
import { FaGithub, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-dark-card border-t border-gray-150 dark:border-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand & Pitch */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <HiOutlineSparkles className="w-5 h-5" />
              </div>
              <span className="text-lg font-black font-display tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                REDUX MART
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Curating premium quality lifestyle apparel, accessories, high-definition acoustics, and minimalist home enhancements.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Catalog Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link to="/products?category=apparel" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Apparel
                </Link>
              </li>
              <li>
                <Link to="/products?category=accessories" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/products?category=electronics" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/products?category=home-living" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Home & Living
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Support
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  FAQ & Shipping
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Returns & Refunds
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Our Company
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  About ReduxMart
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-650 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                  Press & Media
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-150 dark:border-dark-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-400 dark:text-gray-500">
          <span>&copy; {currentYear} ReduxMart Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
