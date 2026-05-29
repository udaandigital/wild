import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { APP_CONFIG } from '../config.js';
import { productService } from '../api/productService.js';

const DEFAULT_ABOUT_TEXT = `Your trusted partner in fitness nutrition. We provide premium quality supplements to help you achieve your fitness goals and build the body you've always wanted.`;

const getPlainText = (html = '') => {
  const element = document.createElement('div');
  element.innerHTML = html;
  return element.textContent?.replace(/\s+/g, ' ').trim() || '';
};

const Footer = () => {
  const [aboutText, setAboutText] = useState(DEFAULT_ABOUT_TEXT);

  useEffect(() => {
    let isMounted = true;

    const fetchAboutText = async () => {
      try {
        const response = await productService.getAbout();
        const content = getPlainText(response.data?.content);

        if (isMounted && content) {
          setAboutText(content);
        }
      } catch (err) {
        console.error('Failed to fetch footer about content:', err);
      }
    };

    fetchAboutText();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <footer className="border-t border-white/10 bg-secondary text-white">
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_220px] md:gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center">
              <img
                src="/brand/wild-sports-nutrition-logo.png"
                alt="Wild Sports Nutrition"
                className="h-auto w-[160px] max-w-full shrink-0 rounded-sm object-contain invert sm:w-[190px] lg:w-[220px]"
              />
            </div>
            <p className="mb-4 max-w-md font-body text-neutral-300">
              {aboutText}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:pt-1">
            <h3 className="mb-4 font-heading text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <a href="/about" className="font-body text-neutral-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          {/* <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=Whey Protein" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Whey Protein
                </Link>
              </li>
              <li>
                <Link to="/products?category=Mass Gainer" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Mass Gainer
                </Link>
              </li>
              <li>
                <Link to="/products?category=Creatine" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Creatine
                </Link>
              </li>
              <li>
                <Link to="/products?category=Pre-Workout" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Pre-Workout
                </Link>
              </li>
            </ul>
          </div> */}
        </div>

        <hr className="my-8 border-white/10" />

        <div className="flex max-w-4xl flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center">
          <p className="font-body text-sm text-neutral-300">
            © 2024 {APP_CONFIG.BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex space-x-6 md:ml-4">
            <a href="#" className="font-body text-sm text-neutral-300 transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="font-body text-sm text-neutral-300 transition-colors hover:text-white">
              Terms of Service
            </a>
          </div>
 <p className="font-body text-xs text-neutral-400 md:basis-full">
  Designed and developed by Udaan Digital
</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
