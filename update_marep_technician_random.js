import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the MAREP data
const marepPath = path.join(__dirname, 'src', 'assets', 'data', 'marep_dummy_50.json');
const marepData = JSON.parse(fs.readFileSync(marepPath, 'utf-8'));

// List of technician images (20 images)
const technicianImages = [
  'technician1.jpeg',
  'technician2.jpg',
  'technician3.jpg',
  'technician4.webp',
  'technician5.jpg',
  'technician6.png',
  'technician7.webp',
  'technician8.jpg',
  'technician9.jpeg',
  'technician91.jpg',
  'technician92.jpg',
  'technician93.jpg',
  'technician94.jpg',
  'technician95.jpeg',
  'technician96.jpg',
  'technician97.jpg',
  'technician98.avif',
  'technician99.avif',
  'technician991.jpg',
  'technician992.jpeg'
];

// Function to get random technician image
function getRandomTechnicianImage() {
  const randomIndex = Math.floor(Math.random() * technicianImages.length);
  return technicianImages[randomIndex];
}

// Update each MAREP report with random technician photo
marepData.forEach(report => {
  report.technician_photo = getRandomTechnicianImage();
});

// Write back to file
fs.writeFileSync(marepPath, JSON.stringify(marepData, null, 2));

console.log('✅ Successfully updated MAREP data with random technician photos!');
console.log(`📊 Updated ${marepData.length} reports`);
console.log(`🖼️  Using ${technicianImages.length} technician images`);
