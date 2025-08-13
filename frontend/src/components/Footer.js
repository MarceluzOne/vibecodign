import React from "react";
import { ArrowUp, Mail, Phone, MapPin, Linkedin, Github, Twitter, Instagram } from "lucide-react";
import { companyInfo, contactInfo } from "../data/mock";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialIcons = {
    linkedin: Linkedin,
    github: Github,
    twitter: Twitter,
    instagram: Instagram
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{companyInfo.name}</h3>
            <p className="text-gray-300 mb-4 text-lg leading-relaxed max-w-md">
              {companyInfo.fullName} - {companyInfo.tagline}
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Crafting innovative software solutions that drive business growth and deliver exceptional user experiences.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {Object.entries(contactInfo.social).map(([platform, url]) => {
                const IconComponent = socialIcons[platform];
                return (
                  <a
                    key={platform}
                    href={url}
                    className="p-3 bg-gray-800 rounded-lg hover:bg-emerald-600 transition-all duration-200 transform hover:scale-110"
                    aria-label={`Follow us on ${platform}`}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "#hero" },
                { name: "About", href: "#about" },
                { name: "Services", href: "#services" },
                { name: "Team", href: "#team" },
                { name: "Portfolio", href: "#portfolio" },
                { name: "Contact", href: "#contact" }
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-200"
                >
                  {contactInfo.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <a 
                  href={`tel:${contactInfo.phone}`}
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-200"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  {contactInfo.address}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 mb-4 md:mb-0">
            © {currentYear} {companyInfo.fullName}. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <button className="text-gray-400 hover:text-emerald-400 transition-colors duration-200">
              Privacy Policy
            </button>
            <button className="text-gray-400 hover:text-emerald-400 transition-colors duration-200">
              Terms of Service
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-all duration-200 transform hover:scale-110"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;