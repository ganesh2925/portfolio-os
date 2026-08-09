import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const publicDir = path.join(process.cwd(), 'public');
  const categories = ['tech_expo', 'certificates', 'convocation'];
  const galleryData: Record<string, string[]> = {};

  categories.forEach((category) => {
    const dirPath = path.join(publicDir, category);
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath);
      // Filter out files that we shouldn't show or that are system files
      const validFiles = files.filter(file => {
        const ext = path.extname(file).toLowerCase();
        // Allow common web image/video formats, skip HEIC (assuming they are converted)
        return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp4'].includes(ext);
      });
      // Map to public URLs
      galleryData[category] = validFiles.map(file => `/${category}/${file}`);
    } else {
      galleryData[category] = [];
    }
  });

  return NextResponse.json(galleryData);
}
