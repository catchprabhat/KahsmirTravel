import { useNavigate } from 'react-router-dom';
import { Clock } from 'lucide-react';

const PackageCard = ({ packageData }) => {
  const navigate = useNavigate();

  return (
    <div
      className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl bg-white border border-slate-200 flex flex-col"
      data-testid={`package-card-${packageData.id}`}
    >
      <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg z-10 shadow-lg">
        Save {packageData.discount}%
      </div>

      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
        <img
          src={packageData.images[0]}
          alt={packageData.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>

      <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-1">
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 leading-tight mb-3 sm:mb-4">{packageData.title}</h3>

        <div className="flex items-center gap-2 text-xs sm:text-sm text-blue-600 mb-2 sm:mb-3">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{packageData.duration}</span>
        </div>

        <p className="text-slate-600 text-xs sm:text-sm mb-4 sm:mb-6">{packageData.location}</p>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-1 sm:mb-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">₹{packageData.price.toLocaleString('en-IN')}</span>
            <span className="text-base sm:text-lg text-slate-400 line-through">₹{packageData.originalPrice.toLocaleString('en-IN')}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mb-3 sm:mb-4">per person</p>

          <button
            onClick={() => navigate(`/package/${packageData.id}`)}
            className="w-full bg-blue-600 text-white py-2 sm:py-2.5 md:py-3 rounded-lg font-bold text-sm sm:text-base hover:bg-blue-700 transition-colors"
            data-testid={`package-details-button-${packageData.id}`}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
