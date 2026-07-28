import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const imagesDir = path.resolve('public/images');

const optimizeImages = async () => {
  const files = fs.readdirSync(imagesDir);

  for (const file of files) {
    if (!file.match(/\.(png|jpg|jpeg)$/i)) continue;

    const inputPath = path.join(imagesDir, file);
    const parsed = path.parse(file);
    const webpPath = path.join(imagesDir, `${parsed.name}.webp`);
    const avifPath = path.join(imagesDir, `${parsed.name}.avif`);

    console.log(`Processing ${file}...`);

    try {
      // Generate WebP
      if (!fs.existsSync(webpPath)) {
        await sharp(inputPath)
          .webp({ quality: 80, effort: 6 })
          .toFile(webpPath);
        console.log(` -> Created ${parsed.name}.webp`);
      }

      // Generate AVIF
      if (!fs.existsSync(avifPath)) {
        await sharp(inputPath)
          .avif({ quality: 75, effort: 6 })
          .toFile(avifPath);
        console.log(` -> Created ${parsed.name}.avif`);
      }
    } catch (err) {
      console.error(`Error processing ${file}:`, err);
    }
  }

  console.log('Optimization complete!');
};

optimizeImages();
