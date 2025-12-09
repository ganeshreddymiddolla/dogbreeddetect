
import React, { useState, useCallback } from 'react';
import { ImageInput } from './ImageInput.tsx';
import { BreedInfo } from './BreedInfo.tsx';
import { Chat } from './Chat.tsx';
import { ErrorIcon, PawLoaderIcon } from './icons.tsx';
import { useGemini } from './useGemini.ts';
import type { BreedDetails, AppState } from './types.ts';

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [breedName, setBreedName] = useState<string | null>(null);
  const [breedDetails, setBreedDetails] = useState<BreedDetails | null>(null);
  const [appState, setAppState] = useState<AppState>('initial');
  const [error, setError] = useState<string | null>(null);

  const { identifyBreed, getBreedDetails, startChat } = useGemini();

  const handleImageSelect = useCallback(async (imageDataUrl: string) => {
    setImage(imageDataUrl);
    setAppState('loading_breed');
    setError(null);
    setBreedName(null);
    setBreedDetails(null);

    try {
      const name = await identifyBreed(imageDataUrl);
      if (!name || name.toLowerCase().includes("not a dog")) {
        setError("We couldn't spot a dog in that picture. Please try another one!");
        setAppState('error');
        return;
      }
      setBreedName(name);
      setAppState('loading_details');

      const details = await getBreedDetails(name);
      setBreedDetails(details);
      setAppState('results');
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An AI hiccup occurred. Please try again.';
      setError(errorMessage);
      setAppState('error');
    }
  }, [identifyBreed, getBreedDetails]);

  const handleReset = () => {
    setImage(null);
    setBreedName(null);
    setBreedDetails(null);
    setError(null);
    setAppState('initial');
  };

  const renderLoadingState = () => (
    <div className="flex flex-col items-center justify-center text-center p-8 min-h-[400px]">
      <PawLoaderIcon className="w-20 h-20 text-indigo-600 mb-6" />
      <h2 className="text-2xl font-bold text-gray-800">
        {appState === 'loading_breed' ? 'Sniffing out the breed...' : 'Fetching fun facts...'}
      </h2>
      <p className="text-gray-500 mt-2 max-w-sm">
        {appState === 'loading_breed'
          ? 'Our digital detective is on the case, analyzing every pixel.'
          : `Digging up the details for the wonderful ${breedName}. Hang tight!`}
      </p>
    </div>
  );

  const renderErrorState = () => (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-red-50 rounded-2xl min-h-[400px] animate-fade-in">
      <ErrorIcon className="w-16 h-16 text-red-500 mb-4" />
      <h2 className="text-2xl font-bold text-red-700">Ruh-roh!</h2>
      <p className="text-red-600 mt-2 mb-6 max-w-md">{error}</p>
      <button
        onClick={handleReset}
        className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-75 transition-all transform hover:scale-105"
      >
        Try Another Snap
      </button>
    </div>
  );

  const renderContent = () => {
    switch (appState) {
      case 'initial':
        return <ImageInput onImageSelect={handleImageSelect} />;
      case 'loading_breed':
      case 'loading_details':
        return renderLoadingState();
      case 'error':
        return renderErrorState();
      case 'results':
        if (image && breedName && breedDetails) {
          return (
            <div className="animate-fade-in">
              <BreedInfo
                image={image}
                breedName={breedName}
                details={breedDetails}
                onReset={handleReset}
              />
              <div className="mt-12 pt-10 border-t-2 border-gray-100">
                 <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Curious for more?</h3>
                <Chat chatInstance={startChat(breedName)} breedName={breedName} />
              </div>
            </div>
          );
        }
        return renderErrorState(); // Fallback
      default:
        return <ImageInput onImageSelect={handleImageSelect} />;
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-5xl sm:text-6xl font-black text-gray-800 tracking-tighter">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">
              Dog Lens AI
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Snap a pic, identify the pup. It's that simple.
          </p>
        </header>

        <main className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-100 p-4 sm:p-8 lg:p-12 w-full transition-all duration-500">
          {renderContent()}
        </main>
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Powered by Google Gemini & a love for dogs</p>
        </footer>
      </div>
    </div>
  );
}
