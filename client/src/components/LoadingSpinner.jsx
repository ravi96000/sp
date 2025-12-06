import { Heart } from 'lucide-react';

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Heart className="w-16 h-16 text-red-500 animate-pulse" />
      <p className="text-gray-400 mt-4">Loading donations...</p>
    </div>
  );
}

export default LoadingSpinner;
