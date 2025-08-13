'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PixelTransition } from '@/components/ui/pixel-transition';
import { Typewriter } from '@/components/ui/typewriter';

interface ProcessingModalProps {
  isOpen: boolean;
  uploadedImage: string | null;
  onProcessingComplete: () => void;
}

export default function ProcessingModal({
  isOpen,
  uploadedImage,
  onProcessingComplete
}: ProcessingModalProps) {
  const [showTypewriter, setShowTypewriter] = useState(false);
  const [typewriterComplete, setTypewriterComplete] = useState(false);

  const processingMessages = [
    "🔍 Analizando tu imagen...",
    "✂️ Eliminando el fondo...",
    "🤖 Mejorando con IA...",
    "✨ Preparando tu foto de perfil...",
  ];

  useEffect(() => {
    if (isOpen) {
      setShowTypewriter(false);
      setTypewriterComplete(false);
      
      // Start the pixel transition after a brief delay
      const timer = setTimeout(() => {
        setShowTypewriter(true);
        
        // Calculate when typewriter will complete all messages
        // With loop=false, it will cycle through all messages once
        // Slower timing: speed=80, waitTime=1500, deleteSpeed=40
        const avgMessageLength = 25; // average characters per message
        const messagesCount = processingMessages.length;
        const typeTime = avgMessageLength * 80; // typing time per message
        const waitTime = 1500; // wait time between messages
        const deleteTime = avgMessageLength * 40; // delete time per message
        
        // Calculate total time: (type + wait + delete) * (messages-1) + (type + wait) for last message
        const totalTime = ((typeTime + waitTime + deleteTime) * (messagesCount - 1)) + (typeTime + waitTime);
        
        // Set completion flag after typewriter finishes
        setTimeout(() => {
          setTypewriterComplete(true);
        }, totalTime + 500); // Add small buffer
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isOpen, processingMessages.length]);

  const handleTransitionComplete = () => {
    // Pixel transition is done, now just wait for typewriter to complete
    // Processing will start automatically when typewriter finishes
  };

  // Start actual processing when typewriter completes
  useEffect(() => {
    if (typewriterComplete) {
      onProcessingComplete();
    }
  }, [typewriterComplete, onProcessingComplete]);

  if (!isOpen) return null;

  const firstContent = uploadedImage ? (
    <Image
      src={uploadedImage}
      alt="Uploaded image"
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, 50vw"
    />
  ) : (
    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
      <div className="text-gray-500 dark:text-gray-400">No image</div>
    </div>
  );

  const secondContent = (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black text-white">
      <div className="text-center">
        {/* Typewriter messages */}
        <div className="min-h-[60px] flex items-center justify-center" style={{ marginBottom: 'var(--card-spacing)' }}>
          {showTypewriter && !typewriterComplete && (
            <Typewriter
              text={processingMessages}
              speed={80}
              waitTime={1500}
              deleteSpeed={40}
              loop={false}
              className="text-h3 text-white font-bold"
              showCursor={true}
              cursorChar="|"
              cursorClassName="text-white"
            />
          )}
          {typewriterComplete && (
            <div className="text-h3 text-white font-bold">
              {processingMessages[processingMessages.length - 1]}
              <span className="text-white animate-pulse">|</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-black rounded-lg max-w-2xl w-full mx-4" style={{ padding: 'var(--card-padding)' }}>
        <div className="flex items-center justify-center" style={{ marginBottom: 'var(--card-spacing)' }}>
          <PixelTransition
            firstContent={firstContent}
            secondContent={secondContent}
            gridSize={12}
            pixelColor="currentColor"
            animationStepDuration={0.6}
            className="w-full max-w-md"
            style={{ height: '400px' }}
            aspectRatio="100%"
            autoPlay={true}
            onTransitionComplete={handleTransitionComplete}
          />
        </div>

        {/* Privacy notice */}
        <div className="text-center">
          <p className="text-[#a1a1aa] text-sm font-normal" style={{ margin: 0 }}>
            🔒 Tu imagen se procesa de forma segura y nunca se almacena en nuestros servidores
          </p>
        </div>
      </div>
    </div>
  );
} 