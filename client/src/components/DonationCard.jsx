import { User, Calendar, Tag, MessageCircle } from 'lucide-react';

function DonationCard({ donation }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-LK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-LK').format(amount);
  };

  return (
    <div className="glass rounded-2xl p-6 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">
              {donation.is_anonymous ? 'Anonymous Donor' : donation.donor_name}
            </h3>
            <div className="flex items-center text-gray-400 text-sm">
              <Calendar className="w-3 h-3 mr-1" />
              {formatDate(donation.created_at)}
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold gradient-text">
            <span className="rupee-symbol">Rs </span>
            {formatAmount(donation.amount)}
          </p>
        </div>
      </div>
      
      {donation.category && (
        <div className="flex items-center mb-3">
          <Tag className="w-4 h-4 text-yellow-400 mr-2" />
          <span className="text-sm text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
            {donation.category}
          </span>
        </div>
      )}
      
      {donation.message && (
        <div className="flex items-start mt-3 p-3 bg-white/5 rounded-lg">
          <MessageCircle className="w-4 h-4 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-gray-300 text-sm italic">"{donation.message}"</p>
        </div>
      )}
    </div>
  );
}

export default DonationCard;
