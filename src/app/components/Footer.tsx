import { Phone, Mail, MapPin, Sprout, MessageCircle } from "lucide-react";
import { contactInfo, foundationInfo } from "../data/products";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=नमस्कार, मला कृषी उत्पादनांबद्दल माहिती हवी आहे.`, '_blank');
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#2d7a3e] rounded-full flex items-center justify-center">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Rajyog Traders</h3>
                <p className="text-xs text-gray-400">Agro Product</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {foundationInfo.descriptionMarathi.substring(0, 150)}...
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="/" className="text-gray-300 hover:text-[#2d7a3e] transition-colors">
                  Home | होम
                </a>
              </li>
              <li>
                <a 
                  href="#products" 
                  className="text-gray-300 hover:text-[#2d7a3e] transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Products | उत्पादने
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  className="text-gray-300 hover:text-[#2d7a3e] transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  About Us | आमच्याबद्दल
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className="text-gray-300 hover:text-[#2d7a3e] transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Contact | संपर्क
                </a>
              </li>
            </ul>
          </div>

          {/* Products Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories | श्रेणी</h3>
            <ul className="space-y-3 text-sm">
              <li className="text-gray-300">
                ताजी उत्पादने | Fresh Produce
              </li>
              <li className="text-gray-300">
                गावरान अंडी | Farm Eggs
              </li>
              <li className="text-gray-300">
                धान्य व कडधान्य | Grains & Pulses
              </li>
              <li className="text-gray-300">
                सेंद्रिय गूळ व हळद | Jaggery & Turmeric
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact | संपर्क</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a 
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-start gap-2 text-gray-300 hover:text-[#2d7a3e] transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{contactInfo.phone}</span>
                </a>
              </li>
              <li>
                <button
                  onClick={handleWhatsApp}
                  className="flex items-start gap-2 text-gray-300 hover:text-[#2d7a3e] transition-colors text-left"
                >
                  <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </li>
              <li>
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-start gap-2 text-gray-300 hover:text-[#2d7a3e] transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="break-all">{contactInfo.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-gray-300">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{contactInfo.addressMarathi}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>
              &copy; {currentYear} {foundationInfo.nameMarathi}. सर्व हक्क राखीव.
            </p>
            <p className="text-center md:text-right">
              ताजे व शुद्ध | शेतकऱ्यांचा विश्वास | दर्जेदार माल
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
