// Utility functions for product data handling

export interface GalleryMediaItem {
  src: string;
  type?: 'image' | 'video';
}

export function buildGalleryMedia(product: any): GalleryMediaItem[] {
  if (!product) return [];
  
  const gallery: GalleryMediaItem[] = [];
  
  // Add main image if available
  if (product.image) {
    gallery.push({ src: product.image, type: 'image' });
  }
  
  // Add gallery images if available
  if (product.gallery && Array.isArray(product.gallery)) {
    product.gallery.forEach((img: string) => {
      if (img && !gallery.some(item => item.src === img)) {
        gallery.push({ src: img, type: 'image' });
      }
    });
  }
  
  // Add images array if available
  if (product.images && Array.isArray(product.images)) {
    product.images.forEach((img: string) => {
      if (img && !gallery.some(item => item.src === img)) {
        gallery.push({ src: img, type: 'image' });
      }
    });
  }
  
  return gallery;
}

export function getPrimaryImage(product: any): string | null {
  if (!product) return null;
  
  if (product.image) return product.image;
  if (product.gallery && Array.isArray(product.gallery) && product.gallery.length > 0) {
    return product.gallery[0];
  }
  if (product.images && Array.isArray(product.images) && product.images.length > 0) {
    return product.images[0];
  }
  
  return null;
}

