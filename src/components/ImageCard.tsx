import type { Image } from '../types';

interface ImageCardProps {
  image: Image;
}

const ImageCard = ({ image }: ImageCardProps) => {
  return (
    <div className="mb-4 break-inside-avoid rounded-xl overflow-hidden border border-gray-200 hover:border-gray-400 transition-all duration-300 ease-in-out bg-white">
      <div className="relative group overflow-hidden">
        <img
          className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
          src={image.urls?.regular || image.imageUrl || ''}
          alt={image.alt_description || 'Image'}
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-sm font-medium truncate">{image.alt_description || 'Untitled'}</p>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {image.user?.name || 'Unknown'}
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            {image.likes || 0}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
