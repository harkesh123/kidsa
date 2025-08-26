import { FOOTER, SITE_CONFIG } from "@/constants";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

const socialIconMap = {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--navy-blue)] text-[var(--off-white)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {SITE_CONFIG.name}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {FOOTER.description}
              </p>
            </div>

            {/* Social links */}
            <div className="flex space-x-4">
              {FOOTER.social.map((social, index) => {
                const IconComponent = socialIconMap[social.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-[#FF6F61] rounded-full flex items-center justify-center hover:bg-opacity-80 transition-all duration-300"
                  >
                    <IconComponent className="w-5 h-5 text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {FOOTER.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#FF6F61] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Programs</h4>
            <ul className="space-y-3">
              {FOOTER.programs.map((program, index) => (
                <li key={index}>
                  <a
                    href={program.href}
                    className="text-gray-300 hover:text-[#FF6F61] transition-colors duration-300">
                    {program.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#FF6F61] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  {FOOTER.contact.address}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#FF6F61] flex-shrink-0" />
                <span className="text-gray-300">
                  {FOOTER.contact.phone}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#FF6F61] flex-shrink-0" />
                <span className="text-gray-300">
                  {FOOTER.contact.email}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#FF914D] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-[#FF914D] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-[#FF914D] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
