import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import ImageLightbox from '@/components/ImageLightbox';
import { packagesData } from '@/data/packages';
import { ChevronLeft, CheckCircle2, XCircle, Calendar, Users, Images as ImagesIcon } from 'lucide-react';

const PackageDetails = () => {
  const { packageId } = useParams();
  const navigate = useNavigate();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const packageData = packagesData.find((pkg) => pkg.id === packageId);

  // Scroll to top when component mounts or packageId changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImage(0);
  }, [packageId]);

  if (!packageData) {
    navigate('/');
    return null;
  }

  const displayedImages = packageData.images.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 sm:mb-8 transition-colors"
            data-testid="back-button"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Back to Packages</span>
          </button>

          {/* Image Gallery Section */}
          <div className="mb-8 sm:mb-10 md:mb-12 -mx-4 sm:-mx-6 md:-mx-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 px-4 sm:px-6 md:px-12">
              {/* Large Image - Left Side */}
              <div className="md:col-span-2">
                <div className="relative h-64 sm:h-80 md:h-[500px] rounded-lg sm:rounded-xl overflow-hidden group cursor-pointer">
                  <img
                    src={packageData.images[selectedImage]}
                    alt="Kashmir Main"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Small Images Grid - Right Side */}
              <div className="grid grid-cols-4 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                {displayedImages.map((img, idx) => {
                  const isLast = idx === 3;
                  return (
                    <div
                      key={idx}
                      onClick={() => isLast ? setIsLightboxOpen(true) : setSelectedImage(idx)}
                      className="relative h-20 sm:h-28 md:h-[242px] rounded-lg sm:rounded-xl overflow-hidden group cursor-pointer"
                    >
                      <img
                        src={img}
                        alt={`Kashmir ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {isLast && (
                        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300 flex flex-col items-center justify-center text-white">
                          <ImagesIcon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 mb-1 sm:mb-2" />
                          <span className="font-bold text-xs sm:text-sm md:text-lg">View All</span>
                          <span className="text-[10px] sm:text-xs md:text-sm">{packageData.images.length} Photos</span>
                        </div>
                      )}
                      <div className={`absolute inset-0 ${isLast ? '' : 'bg-black/0 group-hover:bg-black/20'} transition-colors duration-300`} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Main Content - Left Side */}
            <div className="lg:col-span-2 space-y-8">
              {/* Trip Highlights */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Trip Highlights</h2>
                <div className="flex flex-wrap gap-3">
                  {packageData.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Itinerary */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Detailed Itinerary</h2>
                <div className="relative">
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-200"></div>
                  <div className="space-y-8">
                    {packageData.itinerary.map((day) => (
                      <div key={day.day} className="relative pl-16">
                        <div className="absolute left-0 bg-blue-600 text-white font-bold text-lg w-12 h-12 rounded-full flex items-center justify-center z-10">
                          {day.day}
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                          <h3 className="font-bold text-xl text-slate-900 mb-2">{day.title}</h3>
                          <p className="text-blue-600 font-medium mb-3">{day.description}</p>
                          <ul className="space-y-2 text-slate-600">
                            {day.details.split('.').filter(d => d.trim()).map((detail, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 mt-1 text-blue-600 flex-shrink-0" />
                                <span>{detail.trim()}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="text-sm text-slate-500 mt-4 font-medium">Stay: {day.accommodation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Best Time to Visit */}
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                <h3 className="font-bold text-xl text-slate-900 mb-3">Best Time to Visit</h3>
                <p className="text-slate-600">Dec-Feb: Best for snow | April-June: Pleasant weather</p>
              </div>

              {/* Important Tips */}
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                <h3 className="font-bold text-xl text-slate-900 mb-3">Important Tips</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">○</span>
                    <span>Carry warm clothes even in summer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">○</span>
                    <span>Book Gondola tickets in advance</span>
                  </li>
                </ul>
              </div>

              {/* About the Trip */}
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold">i</span>
                  </div>
                  <h3 className="font-bold text-xl text-slate-900">About the Trip</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">{packageData.about}</p>
              </div>

              {/* Package Includes */}
              <div>
                <h3 className="font-bold text-2xl text-slate-900 mb-4">Package Includes</h3>
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {packageData.includes.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Package Excludes */}
              <div>
                <h3 className="font-bold text-2xl text-slate-900 mb-4">Package Excludes</h3>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {packageData.excludes.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-slate-700">
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div>
                <h3 className="font-bold text-2xl text-slate-900 mb-4">Cost Breakdown</h3>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-slate-600">
                      <span>Accommodation (5 nights)</span>
                      <span>₹9,000</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Transportation</span>
                      <span>₹8,000</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Meals (breakfast only)</span>
                      <span>₹1,800</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Driver allowance</span>
                      <span>₹2,400</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Taxes</span>
                      <span>₹3,799</span>
                    </div>
                  </div>
                  <div className="border-t border-blue-300 pt-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900">Total Package Cost</span>
                      <div className="text-right">
                        <div className="text-2xl font-black text-blue-600">₹{packageData.price.toLocaleString('en-IN')}</div>
                        <div className="text-sm text-green-600 font-bold">{packageData.discount}% off</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <p className="text-sm text-slate-600 font-bold mb-2">Important Notes:</p>
                    <ul className="text-xs text-slate-500 space-y-1">
                      <li>• Ideal for quick getaways</li>
                      <li>• Minimum 2 persons required</li>
                      <li>• Single occupancy: Additional ₹3,000</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Available Batches */}
              <div>
                <h3 className="font-bold text-2xl text-slate-900 mb-4">Available Batches</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {packageData.batches.map((batch, idx) => (
                    <div key={idx}>
                      <p className="font-bold text-slate-900 mb-3">{batch.month}</p>
                      <div className="space-y-2">
                        {batch.dates.map((date, dateIdx) => (
                          <div
                            key={dateIdx}
                            className="bg-white p-4 rounded-lg border border-blue-200 hover:border-blue-400 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Calendar className="w-5 h-5 text-blue-600" />
                                <span className="font-medium text-slate-900">{date} {batch.month}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Users className="w-4 h-4" />
                                <span>{Math.floor(Math.random() * 10) + 6} seats left</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-500 mt-4 text-center">
                  * Batches are subject to availability. Book early to secure your preferred dates.
                </p>
              </div>
            </div>

            {/* Sidebar - Right Side */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Pricing Card */}
                <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200 shadow-lg">
                  <h3 className="font-bold text-2xl text-slate-900 mb-4">Pricing</h3>
                  
                  <div className="mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-slate-900">₹{packageData.price.toLocaleString('en-IN')}</span>
                      <span className="text-xl text-slate-400 line-through">₹{packageData.originalPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-slate-600 mt-1">per person</p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6">
                    <p className="text-green-700 font-bold text-center">Save {packageData.discount}% on this package!</p>
                  </div>

                  <button
                    onClick={() => setIsBookingOpen(true)}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg"
                    data-testid="book-now-button"
                  >
                    Book Now
                  </button>
                </div>

                {/* Need Help Card */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-lg text-slate-900 mb-4">Need Help?</h3>
                  <div className="space-y-3">
                    <a href="tel:+919876543210" className="block text-blue-600 hover:text-blue-700 font-medium">
                      +91 98765 43210
                    </a>
                    <a href="mailto:info@kashmirbliss.com" className="block text-blue-600 hover:text-blue-700 font-medium">
                      info@kashmirbliss.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} packageTitle={packageData.title} />
      <ImageLightbox 
        images={packageData.images} 
        isOpen={isLightboxOpen} 
        onClose={() => setIsLightboxOpen(false)} 
        initialIndex={selectedImage}
      />
    </div>
  );
};

export default PackageDetails;
