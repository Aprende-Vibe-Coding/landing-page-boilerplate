'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { WandSparkles, Sparkles, UserCheck, Edit, Download, Share2 } from 'lucide-react';
import ShareModal from './ShareModal';
import SponsoredBanner from './SponsoredBanner';
import { collections, type EditorConfig } from '../lib/collections';
import { storeImageInBrowser } from '../utils/imageStorage';

// Preset Preview Item Component (same as in destacados but with static image handling)
function PresetPreviewItem({ 
  config, 
  processedImage, 
  onEdit,
  onShare 
}: {
  config: EditorConfig;
  processedImage: string;
  onEdit: (configId: string) => void;
  onShare: (configId: string) => void;
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const generatePreview = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);

    try {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          setHasError(true);
          setIsLoading(false);
          return;
        }

        // Set canvas size - always square for consistent display and downloads
        const maxPreviewSize = 600; // Display size
        const originalWidth = img.width;
        const originalHeight = img.height;
        
        // Calculate display size maintaining square aspect ratio
        const displaySize = Math.min(maxPreviewSize, Math.max(originalWidth, originalHeight));
        
        // Always use square canvas
        canvas.width = displaySize;
        canvas.height = displaySize;
        
        // Enable high-quality rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        // Set high DPI scaling for crisp rendering
        const dpr = window.devicePixelRatio || 1;
        canvas.style.width = displaySize + 'px';
        canvas.style.height = displaySize + 'px';
        canvas.width = displaySize * dpr;
        canvas.height = displaySize * dpr;
        ctx.scale(dpr, dpr);

        // Create clipping path for circle
        if (config.canvasShape === 'circle') {
          ctx.beginPath();
          ctx.arc(canvas.width / (2 * dpr), canvas.height / (2 * dpr), canvas.width / (2 * dpr), 0, Math.PI * 2);
          ctx.clip();
        }

        const drawMainImageAndEffects = () => {
          // Apply background
          if (config.backgroundImageEnabled && config.selectedBackgroundImage) {
            const bgImg = new window.Image();
            bgImg.onload = () => {
              ctx.drawImage(bgImg, 0, 0, displaySize, displaySize);
              
              // Apply filters and draw main image
              drawFilteredImage();
            };
            bgImg.onerror = () => {
              drawColorBackground();
              drawFilteredImage();
            };
            bgImg.crossOrigin = 'anonymous';
            bgImg.src = `/backgrounds/${config.selectedBackgroundImage}.png`;
            return;
          } else {
            drawColorBackground();
            drawFilteredImage();
          }
        };

        const drawColorBackground = () => {
          if (config.gradientType === 'solid') {
            ctx.fillStyle = config.backgroundColor;
            ctx.fillRect(0, 0, displaySize, displaySize);
          } else if (config.gradientType === 'linear') {
            const gradient = ctx.createLinearGradient(0, 0, displaySize, displaySize);
            gradient.addColorStop(0, config.backgroundColor);
            gradient.addColorStop(1, config.secondaryColor);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, displaySize, displaySize);
          } else if (config.gradientType === 'radial') {
            const gradient = ctx.createRadialGradient(
              displaySize / 2, displaySize / 2, 0,
              displaySize / 2, displaySize / 2, displaySize / 2
            );
            gradient.addColorStop(0, config.backgroundColor);
            gradient.addColorStop(1, config.secondaryColor);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, displaySize, displaySize);
          }
        };

        const drawFilteredImage = () => {
          // Create temp canvas for image processing
          const tempCanvas = document.createElement('canvas');
          const tempCtx = tempCanvas.getContext('2d');
          
          if (!tempCtx) {
            setHasError(true);
            setIsLoading(false);
            return;
          }
          
          tempCanvas.width = displaySize;
          tempCanvas.height = displaySize;
          
          // Enable high-quality rendering for temp canvas
          tempCtx.imageSmoothingEnabled = true;
          tempCtx.imageSmoothingQuality = 'high';

          // Draw image to temp canvas with cover fit (scale to fill square)
          const imgAspectRatio = img.width / img.height;
          let drawWidth, drawHeight, drawX, drawY;
          
          if (imgAspectRatio > 1) {
            // Image is wider - scale to fill height
            drawHeight = displaySize;
            drawWidth = displaySize * imgAspectRatio;
            drawX = -(drawWidth - displaySize) / 2;
            drawY = 0;
          } else {
            // Image is taller or square - scale to fill width
            drawWidth = displaySize;
            drawHeight = displaySize / imgAspectRatio;
            drawX = 0;
            drawY = -(drawHeight - displaySize) / 2;
          }
          
          tempCtx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

          // Apply filters
          if (config.filter !== 'none') {
            const imageData = tempCtx.getImageData(0, 0, displaySize, displaySize);
            const data = imageData.data;

            switch (config.filter) {
              case 'bw':
                for (let i = 0; i < data.length; i += 4) {
                  const luminance = (data[i] * 0.299) + (data[i + 1] * 0.587) + (data[i + 2] * 0.114);
                  data[i] = luminance;
                  data[i + 1] = luminance;
                  data[i + 2] = luminance;
                }
                break;
              case 'grayscale':
                for (let i = 0; i < data.length; i += 4) {
                  const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
                  data[i] = avg;
                  data[i + 1] = avg;
                  data[i + 2] = avg;
                }
                break;
              case 'sepia':
                for (let i = 0; i < data.length; i += 4) {
                  const r = data[i];
                  const g = data[i + 1];
                  const b = data[i + 2];
                  data[i] = Math.min(255, (r * 0.393) + (g * 0.769) + (b * 0.189));
                  data[i + 1] = Math.min(255, (r * 0.349) + (g * 0.686) + (b * 0.168));
                  data[i + 2] = Math.min(255, (r * 0.272) + (g * 0.534) + (b * 0.131));
                }
                break;
              case 'brightness':
                for (let i = 0; i < data.length; i += 4) {
                  data[i] = Math.min(255, data[i] + 30);
                  data[i + 1] = Math.min(255, data[i + 1] + 30);
                  data[i + 2] = Math.min(255, data[i + 2] + 30);
                }
                break;
            }
            tempCtx.putImageData(imageData, 0, 0);
          }

          // Apply shadow if enabled
          if (config.shadowEnabled) {
            ctx.save();
            ctx.shadowColor = config.shadowColor;
            ctx.shadowOffsetX = config.shadowOffsetX * 0.5; // Scale down for preview
            ctx.shadowOffsetY = config.shadowOffsetY * 0.5;
            ctx.shadowBlur = config.shadowBlur * 0.5;
            ctx.drawImage(tempCanvas, 0, 0);
            ctx.restore();
          } else {
            ctx.drawImage(tempCanvas, 0, 0);
          }

          // Draw outline if enabled
          if (config.outlineEnabled && config.outlineWidth > 0) {
            ctx.strokeStyle = config.outlineColor;
            ctx.lineWidth = config.outlineWidth;

            if (config.canvasShape === 'circle') {
              ctx.beginPath();
              ctx.arc(
                displaySize / 2,
                displaySize / 2,
                (displaySize / 2) - (config.outlineWidth / 2),
                0,
                Math.PI * 2
              );
              ctx.stroke();
            } else {
              ctx.strokeRect(
                config.outlineWidth / 2,
                config.outlineWidth / 2,
                displaySize - config.outlineWidth,
                displaySize - config.outlineWidth
              );
            }
          }

          const dataUrl = canvas.toDataURL('image/png', 1.0); // Maximum quality for downloads
          setPreviewUrl(dataUrl);
          setIsLoading(false);
        };

        drawMainImageAndEffects();
      };
      img.onerror = () => {
        setHasError(true);
        setIsLoading(false);
      };
      img.crossOrigin = 'anonymous';
      img.src = processedImage;
    } catch (error) {
      console.error('Error generating preview:', error);
      setHasError(true);
      setIsLoading(false);
    }
  }, [processedImage, config]);

  const handleDownload = () => {
    if (previewUrl) {
      const link = document.createElement('a');
      link.download = `foto-perfil-ejemplo-${config.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.png`;
      link.href = previewUrl;
      link.click();
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(config.id);
    }
  };

  // Auto-generate preview when component loads
  useEffect(() => {
    if (processedImage) {
      generatePreview();
    }
  }, [processedImage, config, generatePreview]);

  return (
    <div className="relative group">
      <div 
        className="aspect-square bg-[#2a2a2a] border border-[#374151] overflow-hidden transition-all duration-200 group-hover:border-[#8B5CF6]"
        style={{ 
          boxShadow: 'none'
        }}
      >
        {isLoading ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-5 h-5 animate-spin text-[#8B5CF6]">
              <svg className="w-full h-full" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeDasharray="32" strokeDashoffset="32" className="animate-spin">
                  <animateTransform attributeName="transform" type="rotate" values="0 12 12;360 12 12" dur="1s" repeatCount="indefinite"/>
                </circle>
              </svg>
            </div>
          </div>
        ) : hasError ? (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[#6b7280] text-xs">Error</span>
          </div>
        ) : previewUrl ? (
          <Image
            src={previewUrl}
            alt={config.name}
            fill
            className="object-cover transition-transform duration-200 group-hover:scale-110"
            sizes="25vw"
            quality={95}
          />
        ) : (
          <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center">
            <div className="w-8 h-8 bg-[#374151] rounded animate-pulse"></div>
          </div>
        )}
      </div>

      {/* Preview Name */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <div className="bg-black/80 backdrop-blur-sm px-3 py-1 rounded-lg">
          <span className="text-white text-xs font-medium whitespace-nowrap">{config.name}</span>
        </div>
      </div>

      {/* Dock Container */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
        <div className="flex items-center gap-4 px-6 py-4 rounded-xl bg-black/80 backdrop-blur-xl border border-white/20">
          {/* Download Button */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDownload();
              }}
              className="group relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-300 ease-out hover:scale-110 hover:bg-white/20 hover:-translate-y-1 cursor-pointer"
            >
              <Download className="w-5 h-5 text-white" />
              
              {/* Tooltip */}
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-10 pointer-events-none">
                Descargar
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
              </div>
            </button>
          </div>

          {/* Edit Button */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleEdit();
              }}
              className="group relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-300 ease-out hover:scale-110 hover:bg-white/20 hover:-translate-y-1 cursor-pointer"
            >
              <Edit className="w-5 h-5 text-white" />
              
              {/* Tooltip */}
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-10 pointer-events-none">
                Editar
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
              </div>
            </button>
          </div>

          {/* Share Button */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare(config.id);
              }}
              className="group relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-300 ease-out hover:scale-110 hover:bg-white/20 hover:-translate-y-1 cursor-pointer"
            >
              <Share2 className="w-5 h-5 text-white" />
              
              {/* Tooltip */}
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-10 pointer-events-none">
                Compartir
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ExamplePageTemplateProps {
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  exampleType: 'hombre' | 'mujer' | 'mascota';
}

export default function ExamplePageTemplate({
  title,
  description,
  imagePath,
  imageAlt,
  exampleType
}: ExamplePageTemplateProps) {
  const router = useRouter();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareConfigId, setShareConfigId] = useState<string | null>(null);

  const handleEdit = async (configId: string) => {
    try {
      // Load the static image into a canvas to convert to base64
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) return;
        
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        const base64Data = canvas.toDataURL('image/png');
        
        // Store the image in browser storage temporarily for editing
        const imageId = storeImageInBrowser(base64Data, `ejemplo-${exampleType}.png`);
        
        // Navigate to editor with the temporary image ID and selected preset
        router.push(`/editor?imageId=${imageId}&preset=${configId}`);
      };
      img.crossOrigin = 'anonymous';
      img.src = imagePath;
    } catch (error) {
      console.error('Error loading example image for editing:', error);
    }
  };

  const handleShare = (configId: string) => {
    setShareConfigId(configId);
    setIsShareModalOpen(true);
  };

  const handleBack = () => {
    router.push('/upload');
  };

  return (
    <main className="min-h-screen bg-[#1a1a1a]">
      <div 
        className="container mx-auto px-4" 
        style={{ 
          paddingTop: 'var(--card-padding)', 
          paddingBottom: 'var(--section-spacing)' 
        }}
      >
        {/* Header */}
        <div 
          className="flex items-center" 
          style={{ 
            gap: 'var(--card-spacing)', 
            marginBottom: 'var(--card-spacing)' 
          }}
        >
          <button
            onClick={handleBack}
            className="p-2 bg-[#374151] text-white rounded-lg hover:bg-[#4B5563] transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <div>
            <h1 
              className="text-hero text-white" 
              style={{ 
                margin: 0, 
                marginBottom: '0.5rem' 
              }}
            >
              {title}
            </h1>
            <p 
              className="text-[#a1a1aa]" 
              style={{ margin: 0 }}
            >
              {description}
            </p>
          </div>
        </div>

        {/* Example Image Toolbar */}
        <div 
          className="bg-[#2a2a2a] rounded-lg border border-[#374151]" 
          style={{ 
            padding: 'var(--card-spacing)', 
            marginBottom: 'var(--body-spacing)' 
          }}
        >
          {/* Mobile Layout - Stacked */}
          <div className="block md:hidden">
            {/* First line - Label, Image, and Try Another button */}
            <div className="flex items-center justify-between" style={{ marginBottom: '1rem' }}>
              <div className="flex items-center" style={{ gap: 'var(--card-spacing)' }}>
                <span 
                  className="text-white font-medium" 
                  style={{ margin: 0 }}
                >
                  Ejemplo:
                </span>
                <div className="relative w-12 h-12 bg-[#1a1a1a] rounded-full overflow-hidden border-2 border-[#374151]">
                  <Image
                    src={imagePath}
                    alt={imageAlt}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
              </div>

              {/* Try Another button */}
              <button
                onClick={handleBack}
                className="flex items-center border border-[#4B5563] rounded-lg text-[#a1a1aa] hover:text-white hover:border-[#8B5CF6] transition-colors"
                style={{ 
                  gap: '0.75rem',
                  padding: '0.75rem 1rem'
                }}
              >
                <span className="text-sm font-medium">Probar otra</span>
                <div className="w-6 h-6 bg-[#374151] rounded-full overflow-hidden border border-[#4B5563] transition-colors">
                  <Image
                    src={imagePath}
                    alt="Try another"
                    width={24}
                    height={24}
                    className="object-cover w-full h-full"
                  />
                </div>
              </button>
            </div>

            {/* Second line - Status icons and text */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center" style={{ gap: '0.5rem' }}>
                <WandSparkles className="w-3 h-3 text-[#8B5CF6]" />
                <span 
                  className="text-[#a1a1aa] text-xs" 
                  style={{ margin: 0 }}
                >
                  Fondo eliminado
                </span>
              </div>
              <div className="flex items-center" style={{ gap: '0.5rem' }}>
                <Sparkles className="w-3 h-3 text-[#10b981]" />
                <span 
                  className="text-[#a1a1aa] text-xs" 
                  style={{ margin: 0 }}
                >
                  Mejorado con IA
                </span>
              </div>
              <div className="flex items-center" style={{ gap: '0.5rem' }}>
                <UserCheck className="w-3 h-3 text-[#3b82f6]" />
                <span 
                  className="text-[#a1a1aa] text-xs" 
                  style={{ margin: 0 }}
                >
                  Foto de perfil lista
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Layout - Original Single Line */}
          <div className="hidden md:flex items-center justify-between">
            {/* Left side - Label and Image */}
            <div className="flex items-center" style={{ gap: 'var(--card-spacing)' }}>
              <span 
                className="text-white font-medium" 
                style={{ margin: 0 }}
              >
                Ejemplo:
              </span>
              <div className="relative w-12 h-12 bg-[#1a1a1a] rounded-full overflow-hidden border-2 border-[#374151]">
                <Image
                  src={imagePath}
                  alt={imageAlt}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="flex items-center" style={{ gap: '1rem' }}>
                <div className="flex items-center" style={{ gap: '0.5rem' }}>
                  <WandSparkles className="w-4 h-4 text-[#8B5CF6]" />
                  <span 
                    className="text-[#a1a1aa] text-sm" 
                    style={{ margin: 0 }}
                  >
                    Fondo eliminado
                  </span>
                </div>
                <div className="flex items-center" style={{ gap: '0.5rem' }}>
                  <Sparkles className="w-4 h-4 text-[#10b981]" />
                  <span 
                    className="text-[#a1a1aa] text-sm" 
                    style={{ margin: 0 }}
                  >
                    Mejorado con IA
                  </span>
                </div>
                <div className="flex items-center" style={{ gap: '0.5rem' }}>
                  <UserCheck className="w-4 h-4 text-[#3b82f6]" />
                  <span 
                    className="text-[#a1a1aa] text-sm" 
                    style={{ margin: 0 }}
                  >
                    Foto de perfil lista
                  </span>
                </div>
              </div>
            </div>

            {/* Right side - Try Another button */}
            <button
              onClick={handleBack}
              className="flex items-center border border-[#4B5563] rounded-lg text-[#a1a1aa] hover:text-white hover:border-[#8B5CF6] transition-colors"
              style={{ 
                gap: '0.75rem',
                padding: '0.75rem 1.5rem'
              }}
            >
              <span className="text-sm font-medium">Probar otra foto</span>
              <div className="w-6 h-6 bg-[#374151] rounded-full overflow-hidden border border-[#4B5563] transition-colors">
                <Image
                  src={imagePath}
                  alt="Try another"
                  width={24}
                  height={24}
                  className="object-cover w-full h-full"
                />
              </div>
            </button>
          </div>
        </div>

        {/* Background Options */}
        <div style={{ marginBottom: 'var(--body-spacing)' }}>
          {collections.map((collection, index) => (
            <div key={collection.id}>
              <div style={{ marginBottom: '3rem' }}>
                <h2 
                  className="text-h3 text-white" 
                  style={{ 
                    margin: 0, 
                    marginBottom: '0.5rem' 
                  }}
                >
                  {collection.title}
                </h2>
                <p 
                  className="text-body" 
                  style={{ 
                    margin: 0, 
                    marginBottom: 'var(--card-spacing)' 
                  }}
                >
                  {collection.description}
                </p>
                <div 
                  className="grid grid-cols-2 md:grid-cols-4" 
                  style={{ gap: 'var(--card-padding)' }}
                >
                  {collection.configs.map((config: EditorConfig) => (
                    <PresetPreviewItem
                      key={config.id}
                      config={config}
                      processedImage={imagePath}
                      onEdit={handleEdit}
                      onShare={handleShare}
                    />
                  ))}
                </div>
              </div>
              
              {/* Sponsored Banner after Creative & Artistic (index 1) */}
              {index === 1 && (
                <div className="flex justify-center" style={{ marginBottom: '3rem' }}>
                  <div className="max-w-5xl w-full" style={{ paddingLeft: 'var(--card-spacing)', paddingRight: 'var(--card-spacing)' }}>
                    <SponsoredBanner
                      title="Crea fotos de perfil profesionales"
                      text="Transforma tus fotos casuales en fotos de perfil profesionales con IA. Perfecto para LinkedIn, Webs, y perfiles profesionales."
                      buttonText="Prueba aiselfi.es"
                      imageSrc="/aiselfi-og.png"
                      imageAlt="Fotos profesionales con IA"
                      buttonHref="https://aiselfi.es/"
                    />
                  </div>
                </div>
              )}
              
              {/* Sponsored Banner after all collections (index 3) */}
              {index === 3 && (
                <div className="flex justify-center" style={{ marginBottom: '3rem' }}>
                  <div className="max-w-5xl w-full" style={{ paddingLeft: 'var(--card-spacing)', paddingRight: 'var(--card-spacing)' }}>
                    <SponsoredBanner
                      title="Crea fotos de perfil profesionales"
                      text="Transforma tus fotos casuales en fotos de perfil profesionales con IA. Perfecto para LinkedIn, Webs, y perfiles profesionales."
                      buttonText="Prueba aiselfi.es"
                      imageSrc="/aiselfi-og.png"
                      imageAlt="Fotos profesionales con IA"
                      buttonHref="https://aiselfi.es/"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div 
          className="bg-[#2a2a2a] rounded-lg border border-[#374151]" 
          style={{ 
            padding: 'var(--card-padding)', 
            paddingBottom: 'var(--section-spacing)' 
          }}
        >
          <h3 
            className="text-lg font-semibold text-white" 
            style={{ 
              margin: 0, 
              marginBottom: '0.5rem' 
            }}
          >
            Cómo usar:
          </h3>
          <ul className="text-[#a1a1aa]" style={{ margin: 0, paddingLeft: '1rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>• Coloca el cursor sobre un estilo para ver los botones</li>
            <li style={{ marginBottom: '0.5rem' }}>• Haz clic en el icono de descarga para guardar la imagen estilizada directamente</li>
            <li style={{ margin: 0 }}>• Haz clic en el icono de edición para personalizar el estilo predefinido aún más</li>
          </ul>
        </div>
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        shareUrl={shareConfigId ? `${typeof window !== 'undefined' ? window.location.origin : ''}${typeof window !== 'undefined' ? window.location.pathname : ''}?preset=${shareConfigId}` : ''}
      />
    </main>
  );
} 