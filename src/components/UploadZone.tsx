'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { storeImageInBrowser } from '@/utils/imageStorage';
import ProcessingModal from './ProcessingModal';

export default function UploadZone() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [currentFile, setCurrentFile] = useState<File | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setError(null);
    setCurrentFile(file);
    
    // Create preview URL for the uploaded image
    const previewUrl = URL.createObjectURL(file);
    setUploadedImagePreview(previewUrl);
    
    // Show the processing modal
    setShowModal(true);
  }, []);

  const processImage = useCallback(async () => {
    if (!currentFile) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append('file', currentFile);

    try {
      console.log('Uploading file to remove-bg...');
      const response = await fetch('/api/remove-bg', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Failed to process image: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('Remove-bg response:', data);
      if (!data.success) {
        throw new Error('Failed to process image: API returned unsuccessful');
      }

      // Store the processed image in browser storage for privacy
      console.log('Storing image in browser...');
      const imageId = storeImageInBrowser(data.imageUrl, currentFile.name);
      console.log('Image stored in browser with ID:', imageId);
      
      // Navigate to destacados with the browser storage image ID
      console.log('Navigating to destacados with imageId:', imageId);
      
      // Force a hard navigation to ensure the page reloads
      window.location.href = `/destacados?imageId=${imageId}`;
    } catch (error) {
      console.error('Error in upload process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
      setShowModal(false);
    } finally {
      setIsLoading(false);
    }
  }, [currentFile]);



  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp'],
    },
    maxFiles: 1,
    disabled: isLoading || showModal,
  });

  return (
    <>
      <div className="space-y-6">
        <div {...getRootProps()} className="w-full">
          <input {...getInputProps()} />
          <button
            type="button"
            className={`w-full btn-primary text-lg py-4 ${
              isDragActive ? 'bg-[#7c3aed] transform scale-105' : ''
            } ${isLoading || showModal ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={isLoading || showModal}
          >
            {isDragActive ? 'Arrastra tu imagen aquí' : 'Sube tu foto'}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-900/50 border border-red-500/50 rounded-xl">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.996-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-sm text-red-300">{error}</p>
            </div>
          </div>
        )}
      </div>

      <ProcessingModal
        isOpen={showModal}
        uploadedImage={uploadedImagePreview}
        onProcessingComplete={processImage}
      />
    </>
  );
} 