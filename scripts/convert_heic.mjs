import fs from 'fs';
import path from 'path';
import { promisify } from 'util';
import heicConvert from 'heic-convert';

const publicDir = path.join(process.cwd(), 'public');
const directories = ['tech_expo', 'certificates', 'convocation'];

async function convertHeicFiles() {
  for (const dir of directories) {
    const dirPath = path.join(publicDir, dir);
    if (!fs.existsSync(dirPath)) continue;

    const files = fs.readdirSync(dirPath);
    for (const file of files) {
      if (file.toLowerCase().endsWith('.heic')) {
        const inputPath = path.join(dirPath, file);
        const outputPath = path.join(dirPath, file.replace(/\.HEIC|\.heic/g, '.jpg'));
        
        console.log(`Converting ${inputPath} to JPEG...`);
        const inputBuffer = fs.readFileSync(inputPath);
        
        try {
          const outputBuffer = await heicConvert({
            buffer: inputBuffer, // the HEIC file buffer
            format: 'JPEG',      // output format
            quality: 1           // the jpeg compression quality, between 0 and 1
          });

          fs.writeFileSync(outputPath, outputBuffer);
          console.log(`Successfully converted ${file}. Deleting original...`);
          fs.unlinkSync(inputPath);
        } catch (error) {
          console.error(`Failed to convert ${file}:`, error);
        }
      }
    }
  }
}

convertHeicFiles().then(() => console.log("Conversion complete!"));
