import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroCarousel from '@/components/HeroCarousel';
import PackageCard from '@/components/PackageCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { packagesData } from '@/data/packages';
import { Mail, Phone, MapPin, Mountain, Heart, Shield } from 'lucide-react';
import { useState } from 'react';

const Home = () => {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for reaching out!\nName: ${contactForm.name}\nEmail: ${contactForm.email}\nMessage: ${contactForm.message}`);
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <HeroCarousel />

      {/* Packages Section */}
      <section id="packages" className="py-12 sm:py-16 md:py-20 lg:py-32 max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8" data-testid="packages-section">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-3 sm:mb-4 tracking-tight">
            Recommended Trips
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed px-4">
            Handpicked Kashmir experiences designed for travelers from Bangalore. Each journey promises memories that last a lifetime.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {packagesData.map((pkg) => (
            <PackageCard key={pkg.id} packageData={pkg} />
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-32 bg-white" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-8 sm:mb-10 md:mb-12">About Kashmir Wanderlust Travels</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            {/* Left Side - Text Content */}
            <div className="space-y-4 sm:space-y-6 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                Welcome to Kashmir Wanderlust Travels, your trusted partner for exploring the breathtaking beauty of Kashmir. Based in Bangalore, we specialize in creating magical journeys to the Paradise on Earth.
              </p>
              <p>
                Our passion is to showcase the pristine valleys, snow-capped mountains, serene lakes, and rich cultural heritage of Kashmir. With carefully curated packages and personalized service, we ensure every traveler experiences the true essence of this magnificent destination.
              </p>
              <p className="hidden sm:block">
                From the iconic Dal Lake to the adventurous slopes of Gulmarg, from the lush meadows of Pahalgam to the golden vistas of Sonmarg, we craft experiences that create memories for a lifetime.
              </p>
            </div>

            {/* Right Side - Feature Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              <div className="bg-blue-50 p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-blue-600 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-base sm:text-lg md:text-xl text-slate-900 mb-2 md:mb-3">Expert Local Knowledge</h3>
                <p className="text-slate-600 text-xs sm:text-sm">Our team has extensive knowledge of Kashmir's hidden gems</p>
              </div>

              <div className="bg-blue-50 p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-blue-600 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-base sm:text-lg md:text-xl text-slate-900 mb-2 md:mb-3">Personalized Service</h3>
                <p className="text-slate-600 text-xs sm:text-sm">Tailored itineraries to match your preferences</p>
              </div>

              <div className="bg-blue-50 p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-blue-600 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-base sm:text-lg md:text-xl text-slate-900 mb-2 md:mb-3">Trusted Experience</h3>
                <p className="text-slate-600 text-xs sm:text-sm">Years of experience creating unforgettable journeys</p>
              </div>

              <div className="bg-blue-50 p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-blue-600 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-base sm:text-lg md:text-xl text-slate-900 mb-2 md:mb-3">Customer First</h3>
                <p className="text-slate-600 text-xs sm:text-sm">Your satisfaction and safety are our priorities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-32 bg-slate-50" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-3 sm:mb-4 tracking-tight">
              Get In Touch
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed px-4">
              Have questions about our Kashmir packages? We're here to help plan your perfect mountain escape.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
            {/* Left Side - Contact Info */}
            <div className="space-y-6 sm:space-y-8">
              <div className="flex gap-3 sm:gap-4">
                <div className="bg-blue-100 p-3 sm:p-4 rounded-lg h-fit">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg sm:text-xl text-slate-900 mb-2">Call Us</h3>
                  <p className="text-sm sm:text-base text-slate-600">+91 98765 43210</p>
                  <p className="text-sm sm:text-base text-slate-600">+91 98765 43211</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">Mon-Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="bg-blue-100 p-3 sm:p-4 rounded-lg h-fit">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg sm:text-xl text-slate-900 mb-2">Email Us</h3>
                  <p className="text-sm sm:text-base text-slate-600 break-all">info@kashmirwanderlust.com</p>
                  <p className="text-sm sm:text-base text-slate-600 break-all">bookings@kashmirwanderlust.com</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="bg-blue-100 p-3 sm:p-4 rounded-lg h-fit">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg sm:text-xl text-slate-900 mb-2">Visit Us</h3>
                  <p className="text-sm sm:text-base text-slate-600">MG Road, Bangalore</p>
                  <p className="text-sm sm:text-base text-slate-600">Karnataka - 560001</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">By appointment only</p>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-100">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm sm:text-base">Your Name</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your name"
                    data-testid="contact-name-input"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm sm:text-base">Email Address</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="your@email.com"
                    data-testid="contact-email-input"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm sm:text-base">Message</label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Tell us about your travel plans..."
                    data-testid="contact-message-input"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 sm:py-3 rounded-lg font-bold text-sm sm:text-base hover:bg-blue-700 transition-colors"
                  data-testid="contact-submit-button"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Home;
