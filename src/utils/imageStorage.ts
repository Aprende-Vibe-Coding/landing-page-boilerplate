// Browser-only image storage utilities
// All images stay in the user's browser for privacy

export interface StoredImage {
  id: string;
  data: string; // base64 data URL
  originalName?: string;
  timestamp: number;
  processed?: boolean;
}

class ImageStorage {
  private storageKey = 'pfp_maker_images';
  private useSessionStorage: boolean;

  constructor(useSessionStorage = true) {
    this.useSessionStorage = useSessionStorage;
  }

  private getStorage() {
    return this.useSessionStorage ? sessionStorage : localStorage;
  }

  // Store image in browser only
  storeImage(imageData: string, originalName?: string): string {
    const id = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const image: StoredImage = {
      id,
      data: imageData,
      originalName,
      timestamp: Date.now(),
      processed: false
    };

    const images = this.getAllImages();
    images.push(image);
    
    try {
      this.getStorage().setItem(this.storageKey, JSON.stringify(images));
      return id;
    } catch (error) {
      console.error('Storage limit exceeded:', error);
      // Auto-cleanup old images if storage is full
      this.cleanupOldImages();
      this.getStorage().setItem(this.storageKey, JSON.stringify([image]));
      return id;
    }
  }

  // Get image by ID
  getImage(id: string): StoredImage | null {
    const images = this.getAllImages();
    return images.find(img => img.id === id) || null;
  }

  // Get all images
  getAllImages(): StoredImage[] {
    try {
      const stored = this.getStorage().getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading images:', error);
      return [];
    }
  }

  // Update image (e.g., mark as processed)
  updateImage(id: string, updates: Partial<StoredImage>): boolean {
    const images = this.getAllImages();
    const index = images.findIndex(img => img.id === id);
    
    if (index === -1) return false;
    
    images[index] = { ...images[index], ...updates };
    this.getStorage().setItem(this.storageKey, JSON.stringify(images));
    return true;
  }

  // Remove image
  removeImage(id: string): boolean {
    const images = this.getAllImages();
    const filteredImages = images.filter(img => img.id !== id);
    
    if (filteredImages.length === images.length) return false;
    
    this.getStorage().setItem(this.storageKey, JSON.stringify(filteredImages));
    return true;
  }

  // Clear all images
  clearAll(): void {
    this.getStorage().removeItem(this.storageKey);
  }

  // Cleanup old images (keep only last 10)
  private cleanupOldImages(): void {
    const images = this.getAllImages();
    if (images.length > 10) {
      const recentImages = images
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 10);
      this.getStorage().setItem(this.storageKey, JSON.stringify(recentImages));
    }
  }

  // Get storage usage info
  getStorageInfo(): { used: number; available: number; images: number } {
    const images = this.getAllImages();
    const dataSize = JSON.stringify(images).length;
    
    return {
      used: dataSize,
      available: 5 * 1024 * 1024 - dataSize, // Assuming ~5MB limit
      images: images.length
    };
  }
}

// Export singleton instances
export const sessionImageStorage = new ImageStorage(true);  // Clears on browser close
export const persistentImageStorage = new ImageStorage(false); // Persists across sessions

// Utility functions for easy use
export const storeImageInBrowser = (imageData: string, originalName?: string): string => {
  return sessionImageStorage.storeImage(imageData, originalName);
};

export const getImageFromBrowser = (id: string): StoredImage | null => {
  return sessionImageStorage.getImage(id);
};

export const clearAllBrowserImages = (): void => {
  sessionImageStorage.clearAll();
};

// Convert File to base64 data URL
export const fileToDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Download image from browser storage
export const downloadImageFromBrowser = (id: string, filename?: string): void => {
  const image = getImageFromBrowser(id);
  if (!image) return;

  const link = document.createElement('a');
  link.href = image.data;
  link.download = filename || `pfp_${id}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}; 