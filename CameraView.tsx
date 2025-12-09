
import React, { useRef, useEffect, useState } from 'react';
import { BackIcon } from './icons.tsx';

interface CameraViewProps {
  onCapture: (imageDataUrl: string) => void;
  onCancel: () => void;
}

export function CameraView({ onCapture, onCancel }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mediaStream: MediaStream;
    const startCamera = async () => {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing environment camera:", err);
        try {
            mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (fallbackErr) {
            console.error("Error accessing fallback camera:", fallbackErr);
            setError("Could not access the camera. Please ensure permissions are granted in your browser settings.");
        }
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center animate-fade-in">
      <div className="relative w-full max-w-2xl aspect-w-4 aspect-h-3 bg-black rounded-2xl overflow-hidden shadow-2xl">
        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
        <canvas ref={canvasRef} className="hidden" />
        <div className="absolute top-4 left-4">
            <button
              onClick={onCancel}
              className="p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
              aria-label="Cancel"
            >
              <BackIcon className="w-6 h-6" />
            </button>
        </div>
        {error && <div className="absolute bottom-4 left-4 right-4 p-3 bg-red-500/80 text-white text-center rounded-lg">{error}</div>}
      </div>
      <div className="flex justify-center items-center mt-6 w-full">
        <button
          onClick={handleCapture}
          disabled={!stream}
          className="w-20 h-20 rounded-full bg-white/30 p-1.5 ring-4 ring-white/50 ring-offset-4 ring-offset-transparent disabled:opacity-50 transition-all transform active:scale-90 focus:outline-none"
          aria-label="Capture photo"
        >
          <div className="w-full h-full rounded-full bg-white" />
        </button>
      </div>
    </div>
  );
}
