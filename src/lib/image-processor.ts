import fs from 'fs';
import path from 'path';
import https from 'https';
import sharp from 'sharp';

const PUBLIC_DIR = path.join(process.cwd(), 'public');
const BLOG_IMAGES_DIR = path.join(PUBLIC_DIR, 'blog-images');
const COURSES_IMAGES_DIR = path.join(PUBLIC_DIR, 'courses-images');

// Ensure the images directories exist
if (!fs.existsSync(BLOG_IMAGES_DIR)) {
  fs.mkdirSync(BLOG_IMAGES_DIR, { recursive: true });
}
if (!fs.existsSync(COURSES_IMAGES_DIR)) {
  fs.mkdirSync(COURSES_IMAGES_DIR, { recursive: true });
}

export async function downloadAndOptimizeImage(
  imageUrl: string,
  slug: string,
  type: 'cover' | 'inline',
  altText?: string,
  contentType: 'blog' | 'courses' = 'blog'
): Promise<string> {
  try {
    // Determine the correct directory and path prefix based on content type
    const imagesDir = contentType === 'courses' ? COURSES_IMAGES_DIR : BLOG_IMAGES_DIR;
    const pathPrefix = contentType === 'courses' ? '/courses-images/' : '/blog-images/';

    // If the image is already local, return its path
    if (imageUrl.startsWith(pathPrefix)) {
      return imageUrl;
    }

    // Create a filename using just the slug for better SEO
    const filename = `${slug}${altText ? `-${altText.replace(/[^a-z0-9]/gi, '-')}` : ''}.webp`;
    const outputPath = path.join(imagesDir, filename);
    const publicPath = `${pathPrefix}${filename}`;

    // Check if the image already exists
    if (fs.existsSync(outputPath)) {
      return publicPath;
    }

    // Download the image
    const imageBuffer = await new Promise<Buffer>((resolve, reject) => {
      https.get(imageUrl, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download image: ${response.statusCode}`));
          return;
        }

        const chunks: Buffer[] = [];
        response.on('data', (chunk) => chunks.push(chunk));
        response.on('end', () => resolve(Buffer.concat(chunks)));
        response.on('error', reject);
      }).on('error', reject);
    });

    // Process the image with sharp - only convert to WebP and optimize
    await sharp(imageBuffer)
      .webp({ quality: 80 }) // Convert to WebP format with good quality
      .toFile(outputPath);

    console.log(`Image optimized and saved: ${publicPath}`);
    return publicPath;
  } catch (error) {
    console.error('Error processing image:', error);
    // Return the original URL if processing fails
    return imageUrl;
  }
}