
import React from 'react';
import type { BreedDetails } from './types.ts';
import { BackIcon, OriginIcon, LifespanIcon, HeightIcon, WeightIcon, TemperamentIcon, HealthIcon, DietIcon } from './icons.tsx';

interface BreedInfoProps {
  image: string;
  breedName: string;
  details: BreedDetails;
  onReset: () => void;
}

const DetailCard = ({ label, value, icon }: { label: string; value: string | undefined; icon: React.ReactNode }) => (
  <div className="bg-white p-4 rounded-xl text-left shadow-lg flex items-center gap-4">
    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
        {icon}
    </div>
    <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-lg font-bold text-gray-800">{value || 'N/A'}</p>
    </div>
  </div>
);

const InfoSection = ({ title, content, icon }: { title: string; content: string | string[] | undefined; icon: React.ReactNode }) => {
    if (!content) return null;
    const isList = Array.isArray(content);
    return (
        <div className="mt-8">
            <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 text-indigo-500">{icon}</div>
                <h4 className="text-xl font-bold text-gray-800">{title}</h4>
            </div>
            {isList ? (
                <div className="flex flex-wrap gap-2">
                    {content.map((item, index) => (
                        <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">{item}</span>
                    ))}
                </div>
            ) : (
                <p className="text-gray-600 leading-relaxed">{content}</p>
            )}
        </div>
    );
};

export function BreedInfo({ image, breedName, details, onReset }: BreedInfoProps) {
  return (
    <div className="animate-slide-up">
      <div className="relative mb-6">
        <button
          onClick={onReset}
          className="absolute -top-4 -left-4 z-10 flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-colors"
          aria-label="Go back"
        >
          <BackIcon className="w-5 h-5 text-gray-700" />
          <span className="font-semibold text-gray-800">New Scan</span>
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-2 flex flex-col items-center">
          <img src={image} alt="User uploaded dog" className="rounded-2xl shadow-2xl object-cover w-full aspect-square" />
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-5xl font-black text-gray-900 tracking-tight">{breedName}</h2>
          <p className="text-lg text-gray-500 italic mt-1">{details.scientificName || 'Canis lupus familiaris'}</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <DetailCard label="Origin" value={details.origin} icon={<OriginIcon className="w-6 h-6"/>} />
            <DetailCard label="Lifespan" value={details.lifespan} icon={<LifespanIcon className="w-6 h-6"/>} />
            <DetailCard label="Height" value={details.size?.height} icon={<HeightIcon className="w-6 h-6"/>} />
            <DetailCard label="Weight" value={details.size?.weight} icon={<WeightIcon className="w-6 h-6"/>} />
          </div>

          <div className="mt-6">
            <InfoSection title="Temperament" content={details.temperament} icon={<TemperamentIcon className="w-full h-full"/>} />
            <InfoSection title="Common Health Issues" content={details.health} icon={<HealthIcon className="w-full h-full"/>} />
            <InfoSection title="Dietary Needs" content={details.diet} icon={<DietIcon className="w-full h-full"/>} />
          </div>
        </div>
      </div>
    </div>
  );
}
