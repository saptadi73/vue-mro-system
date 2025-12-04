import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// List of available pilot images
const availablePilotImages = [
  'pilot1.jpg',
  'pilot2.webp',
  'pilot3.jpg',
  'pilot4.jpg',
  'pilot5.jpg',
  'pilot6.jpeg',
  'pilot7.webp',
  'pilot8.jpg',
  'pilot9.jpg',
  'pilot91.jpg',
  'pilot92.webp',
  'pilot93.jpg',
  'pilot94.jpg',
  'pilot95.webp',
  'pilot97.webp',
  'pilot98.jpg',
  'pilot99.jpg',
  'pilot991.jpg',
  'pilot992.jpeg',
  'pilot993.jpg'
];

// Function to get random pilot image
function getRandomPilotImage() {
  const randomIndex = Math.floor(Math.random() * availablePilotImages.length);
  return availablePilotImages[randomIndex];
}

// Read the JSON file
const filePath = path.join(__dirname, 'src', 'assets', 'data', 'pirep_dummy_50.json');
const pirepData = JSON.parse(fs.readFileSync(filePath, 'utf8'));

console.log(`Updating ${pirepData.length} PIREP records...\n`);

// Update each PIREP with random pilot image
pirepData.forEach((pirep, index) => {
  const randomImage = getRandomPilotImage();
  pirep.pilot_photo = randomImage;
  console.log(`PIREP ${index + 1} (${pirep.flight_number}): ${pirep.pilot_name} -> ${randomImage}`);
});

// Write back to file
fs.writeFileSync(filePath, JSON.stringify(pirepData, null, 2), 'utf8');
console.log('\n✅ Successfully updated all PIREP pilot photos!');
console.log(`📁 Updated file: ${filePath}`);
console.log(`📊 Total PIREPs updated: ${pirepData.length}`);
