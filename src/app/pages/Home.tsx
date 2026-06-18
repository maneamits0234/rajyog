import { Phone, MessageCircle, Shield, Heart, Sprout, Wheat, Award, CheckCircle2, Star, Mail } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { Footer } from "../components/Footer";
import { products, contactInfo, foundationInfo } from "../data/products";

export function Home() {
  const featuredProducts = products.filter(p => p.featured);
  const allProducts = products;

  const handleCallNow = () => {
    window.location.href = `tel:${contactInfo.phone}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=नमस्कार, मला कृषी उत्पादनांबद्दल माहिती हवी आहे.`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#e8f5e9] via-white to-[#fef7ed] overflow-hidden">
        <div className="container mx-auto px-4 py-12 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 text-center lg:text-left">
              <div className="inline-block bg-[#2d7a3e]/10 text-[#2d7a3e] px-4 py-2 rounded-full text-sm font-medium">
                ताजे, शुद्ध आणि सकस कृषी उत्पादने
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-[#2d7a3e]">राजयोग ट्रेडर्स</span>
                <br />
                शेतकऱ्यांचा विश्वास
              </h1>
              
              <p className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {foundationInfo.taglineMarathi}
              </p>

              <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                थेट शेतातून आलेली ताजी भाजीपाला, धान्य, गावरान अंडी आणि सेंद्रिय कृषी उत्पादने. 
                योग्य दरात व दर्जेदार माल मिळण्याचे खात्रीशीर ठिकाण.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button
                  onClick={handleCallNow}
                  className="group bg-[#2d7a3e] hover:bg-[#245c30] text-white px-6 md:px-8 py-3 md:py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-base md:text-lg font-semibold"
                >
                  <Phone className="w-5 h-5 group-hover:animate-pulse" />
                  <span>आता कॉल करा</span>
                </button>
                
                <button
                  onClick={handleWhatsApp}
                  className="group bg-[#25D366] hover:bg-[#20BA5A] text-white px-6 md:px-8 py-3 md:py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-base md:text-lg font-semibold"
                >
                  <MessageCircle className="w-5 h-5 group-hover:animate-pulse" />
                  <span>WhatsApp वर संपर्क</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6 pt-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-[#2d7a3e]" />
                  <span>दर्जेदार माल</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-[#2d7a3e]" />
                  <span>ताजे व शुद्ध</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-[#2d7a3e]" />
                  <span>शेतकऱ्यांचा विश्वास</span>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1595855759920-86582396756a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWphcmF0JTIwZmFybXxlbnwxfHx8fDE3NzUyMDUxMDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Agricultural Products Rajyog Traders"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                />
                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">5000+ समाधानी ग्राहक</p>
                      <p className="text-sm text-gray-600">दर्जेदार आणि ताजी उत्पादने</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="hidden lg:block absolute -top-6 -right-6 bg-white p-4 rounded-full shadow-xl">
                <Sprout className="w-8 h-8 text-[#2d7a3e]" />
              </div>
              <div className="hidden lg:block absolute -bottom-6 -left-6 bg-white p-4 rounded-full shadow-xl">
                <Wheat className="w-8 h-8 text-[#8b7355]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-gradient-to-br from-[#e8f5e9] to-white p-6 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#2d7a3e] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Sprout className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
                ताजे व शुद्ध
              </h3>
              <p className="text-xs md:text-sm text-gray-600">
                थेट शेतातून आलेली उत्पादने
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#fef7ed] to-white p-6 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#8b7355] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
                दर्जेदार माल
              </h3>
              <p className="text-xs md:text-sm text-gray-600">
                उत्कृष्ट आणि निवडक दर्जा
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#e8f5e9] to-white p-6 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#2d7a3e] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Wheat className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
                शेतकऱ्यांचा विश्वास
              </h3>
              <p className="text-xs md:text-sm text-gray-600">
                विश्वासार्ह व्यापारी भागीदारी
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#fef7ed] to-white p-6 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#8b7355] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Award className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
                योग्य दर
              </h3>
              <p className="text-xs md:text-sm text-gray-600">
                दर्जेदार माल योग्य भावात
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              आमची उत्पादने
            </h2>
            <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto px-4">
              थेट शेतातून आलेली ताजी, पौष्टिक आणि दर्जेदार कृषी उत्पादने
            </p>
          </div>

          {/* Product Grid - Responsive */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                आमच्याबद्दल
              </h2>
              <p className="text-lg md:text-xl text-[#2d7a3e] font-semibold">
                {foundationInfo.nameMarathi}
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#e8f5e9] to-white p-6 md:p-10 rounded-2xl shadow-lg">
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                {foundationInfo.descriptionMarathi}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-[#2d7a3e] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">थेट शेतीतून</h4>
                    <p className="text-sm text-gray-600">स्थानिक शेतकऱ्यांच्या शेतातून थेट ग्राहकांपर्यंत</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-[#2d7a3e] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">ताजेपणाची हमी</h4>
                    <p className="text-sm text-gray-600">१००% ताजे, शुद्ध आणि सकस अन्नधान्य</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-[#2d7a3e] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">दर्जेदार माल</h4>
                    <p className="text-sm text-gray-600">उत्कृष्ट गुणवत्तेचे कडक नियंत्रण</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-[#2d7a3e] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">योग्य दर व विश्वास</h4>
                    <p className="text-sm text-gray-600">वाजवी आणि परवडणाऱ्या दरात मालाची विक्री</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-[#2d7a3e] to-[#245c30] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
            आजच ताजे व शुद्ध कृषी माल खरेदी करा
          </h2>
          <p className="text-base md:text-lg mb-6 md:mb-8 opacity-95 max-w-2xl mx-auto">
            थेट शेतातील ताजेपणा आणि शुद्धतेचा आस्वाद घ्या. आजच ऑर्डर करा किंवा आमच्याशी संपर्क साधा.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleCallNow}
              className="group bg-white text-[#2d7a3e] hover:bg-gray-100 px-6 md:px-8 py-3 md:py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-2 text-base md:text-lg font-semibold w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5 group-hover:animate-pulse" />
              <span>आता कॉल करा</span>
            </button>
            
            <button
              onClick={handleWhatsApp}
              className="group bg-[#25D366] hover:bg-[#20BA5A] text-white px-6 md:px-8 py-3 md:py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-2 text-base md:text-lg font-semibold w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-5 h-5 group-hover:animate-pulse" />
              <span>WhatsApp करा</span>
            </button>
          </div>

          <p className="text-sm mt-6 opacity-90">
            {contactInfo.phone} | २४ तास उपलब्ध
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-16 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              आमच्याशी संपर्क साधा
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              आम्हाला तुम्हाला मदत करण्यात आनंद होईल
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-6">
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <Phone className="w-10 h-10 text-[#2d7a3e] mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">फोन</h3>
              <p className="text-sm text-gray-600 text-center">{contactInfo.phone}</p>
            </a>

            <button
              onClick={handleWhatsApp}
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <MessageCircle className="w-10 h-10 text-[#25D366] mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
              <p className="text-sm text-gray-600 text-center">त्वरित प्रतिसाद</p>
            </button>

            <a
              href={`mailto:${contactInfo.email}`}
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <Mail className="w-10 h-10 text-[#2d7a3e] mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">ईमेल</h3>
              <p className="text-xs text-gray-600 text-center break-all px-2">{contactInfo.email}</p>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
