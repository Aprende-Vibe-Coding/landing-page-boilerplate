import React from 'react';
import Image from 'next/image';

// Google Drive Icon Component
const GoogleDriveIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
    <path d="M19.2951 19.5C19.0276 19.965 19.1461 20.34 18.6976 20.5985C18.2491 20.8575 17.7326 21 17.1951 21H6.80508C6.26808 21 5.75208 20.8575 5.30308 20.599C4.85408 20.3405 4.97258 19.965 4.70508 19.5L8.54008 15H15.4601L19.2951 19.5Z" fill="#1E88E5"/>
    <path d="M13.7305 3.49986C14.267 3.49886 14.7825 3.14186 15.231 3.40086C15.6795 3.66036 16.061 4.03586 16.3295 4.50136L21.5245 13.4994C21.793 13.9644 21.928 14.4829 21.9285 15.0004C21.929 15.5189 21.295 16.0369 21.0255 16.5009L15.462 14.9984L12 9.00186L13.7305 3.49986Z" fill="#FBC02D"/>
    <path d="M21.9309 15C21.9309 15.52 21.7959 16.035 21.5259 16.5L19.6909 19.675C19.4259 20.065 19.0859 20.375 18.6959 20.6L15.4609 15H21.9309Z" fill="#E53935"/>
    <path d="M2.97331 16.5012C2.70431 16.0372 2.07031 15.5192 2.07031 15.0012C2.07081 14.4832 2.20531 13.9647 2.47431 13.4992L7.66931 4.50116C7.93781 4.03616 8.31931 3.66016 8.76731 3.40116C9.21581 3.14166 9.73181 3.49866 10.2683 3.49966L11.9978 9.00416L8.53681 14.9987L2.97331 16.5012Z" fill="#4CAF50"/>
    <path d="M8.54031 15L5.30531 20.6C4.91531 20.375 4.57531 20.065 4.31031 19.675L2.47531 16.5C2.20531 16.035 2.07031 15.52 2.07031 15H8.54031Z" fill="#1565C0"/>
    <path d="M15.2306 3.4L12.0006 9L8.76562 3.4C9.15562 3.175 9.59562 3.035 10.0656 3.005L13.7306 3C14.2706 3 14.7856 3.14 15.2306 3.4Z" fill="#2E7D32"/>
  </svg>
);

interface ComparisonCardProps {
  title: string;
  images: string[];
  badgeType: 'success' | 'fail';
  driveLink?: string;
}

const ComparisonCard: React.FC<ComparisonCardProps> = ({ title, images, badgeType, driveLink }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        {driveLink && (
          <a 
            href={driveLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
          >
            <GoogleDriveIcon />
            See all 100 photos
          </a>
        )}
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {images.map((image, index) => (
          <div key={index} className="aspect-[4/5] relative rounded-lg overflow-hidden">
            <Image
              src={image}
              alt={`${title} image ${index + 1}`}
              fill
              className="object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Badge */}
      <div className="absolute top-4 right-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
          badgeType === 'success' 
            ? 'bg-green-500' 
            : 'bg-red-500'
        }`}>
          {badgeType === 'success' ? '✓' : '✗'}
        </div>
      </div>
    </div>
  );
};

const ComparisonSection: React.FC = () => {
  // You can replace these with actual image paths from your public folder
  const ourAppImages = [
    '/placeholder.png',
    '/placeholder.png', 
    '/placeholder.png',
    '/placeholder.png'
  ];

  const otherAppsImages = [
    '/placeholder.png',
    '/placeholder.png',
    '/placeholder.png', 
    '/placeholder.png'
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Why is PFP Maker the best AI portrait generator?
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            PFP Maker{' '}
            <span className="relative">
              <span className="bg-green-200 px-2 py-1 rounded text-green-800 font-semibold">
                saves identity
              </span>
            </span>{' '}
            and generates exactly{' '}
            <span className="relative">
              <span className="bg-purple-200 px-2 py-1 rounded text-purple-800 font-semibold">
                the same person
              </span>
            </span>
            . Other apps generate{' '}
            <span className="relative">
              <span className="bg-red-200 px-2 py-1 rounded text-red-800 font-semibold">
                random
              </span>
            </span>{' '}
            lookalikes
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <ComparisonCard
            title="PFP Maker"
            images={ourAppImages}
            badgeType="success"
            driveLink="https://drive.google.com/drive/folders/1XBb26Hvl5FWud9gZsj3noovEk3Kp8g9i?usp=sharing"
          />
          <ComparisonCard
            title="Other apps"
            images={otherAppsImages}
            badgeType="fail"
            driveLink="https://drive.google.com/drive/folders/1XBb26Hvl5FWud9gZsj3noovEk3Kp8g9i?usp=sharing"
          />
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection; 