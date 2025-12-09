
import React, { useRef, useState } from 'react';
import { CameraView } from './CameraView.tsx';
import { UploadIcon, CameraIcon, DogPawIcon } from './icons.tsx';

interface ImageInputProps {
  onImageSelect: (imageDataUrl: string) => void;
}

export function ImageInput({ onImageSelect }: ImageInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showCamera, setShowCamera] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageSelect(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleCameraCapture = (imageDataUrl: string) => {
    setShowCamera(false);
    onImageSelect(imageDataUrl);
  };

  if (showCamera) {
    return <CameraView onCapture={handleCameraCapture} onCancel={() => setShowCamera(false)} />;
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-indigo-50/50 animate-fade-in">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      <div className="text-center">
        <div className="mx-auto h-20 w-20 text-indigo-300">
            <DogPawIcon />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-gray-800">What's that dog?</h3>
        <p className="mt-2 text-md text-gray-500 max-w-md">
          Upload a photo or use your camera to instantly identify a dog's breed and learn all about it.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
          <button
            type="button"
            onClick={handleUploadClick}
            className="inline-flex items-center justify-center gap-x-3 rounded-full bg-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all transform hover:scale-105"
          >
            <UploadIcon className="h-6 w-6" aria-hidden="true" />
            Upload Photo
          </button>
          <button
            type="button"
            onClick={() => setShowCamera(true)}
            className="inline-flex items-center justify-center gap-x-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-gray-900 shadow-lg ring-1 ring-inset ring-gray-200 hover:bg-gray-50 transition-all transform hover:scale-105"
          >
            <CameraIcon className="h-6 w-6" aria-hidden="true" />
            Use Camera
          </button>
        </div>
      </div>
    </div>
  );
}
