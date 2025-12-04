import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read MAREP dummy data
const marepDataPath = path.join(__dirname, 'src', 'assets', 'data', 'marep_dummy_50.json');
const marepData = JSON.parse(fs.readFileSync(marepDataPath, 'utf8'));

// Available technician images (assuming you have these in assets/images/technician/)
const technicianImages = [
  'tech_001.jpg',
  'tech_002.jpg',
  'tech_003.jpg',
  'tech_004.jpg',
  'tech_005.jpg',
  'tech_006.jpg',
  'tech_007.jpg',
  'tech_008.jpg',
  'tech_009.jpg',
  'tech_010.jpg',
  'tech_011.jpg',
  'tech_012.jpg',
  'tech_013.jpg',
  'tech_014.jpg',
  'tech_015.jpg',
  'tech_016.jpg',
  'tech_017.jpg',
  'tech_018.jpg',
  'tech_019.jpg',
  'tech_020.jpg'
];

// Function to get random technician image
function getRandomTechnicianImage() {
  const randomIndex = Math.floor(Math.random() * technicianImages.length);
  return technicianImages[randomIndex];
}

// Update all MAREP reports with random technician images
const updatedMarepData = marepData.map(marep => {
  return {
    ...marep,
    technician_image: getRandomTechnicianImage()
  };
});

// Write updated data back to file
fs.writeFileSync(marepDataPath, JSON.stringify(updatedMarepData, null, 2), 'utf8');

console.log('✅ Successfully updated all MAREP reports with technician images');
console.log(`📊 Total reports updated: ${updatedMarepData.length}`);
console.log(`🖼️  Using ${technicianImages.length} different technician images`);

// Display sample of updated data
console.log('\n📋 Sample of updated MAREP data:');
updatedMarepData.slice(0, 5).forEach((marep, index) => {
  console.log(`${index + 1}. WO-${String(marep.workorder_id).padStart(6, '0')} - ${marep.technician_name} - ${marep.technician_image}`);
});
