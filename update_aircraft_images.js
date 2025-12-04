import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// List of available aircraft images
const availableImages = [
  'aircraft1.jpeg',
  'aircraft2.jpg',
  'aircraft3.jpg',
  'aircraft4.jpg',
  'aircraft5.jpg',
  'aircraft6.jpg',
  'aircraft7.jpg',
  'aircraft8.jpg',
  'aircraft9.jpg',
  'aircraft91.jpg',
  'aircraft92.jpg',
  'aircraft93.jpg',
  'aircraft94.jpg',
  'aircraft96.png',
  'garuda_boeing_738_800.jpg',
  'icon_pesawat.jpg'
];

// Function to get random image
function getRandomImage() {
  const randomIndex = Math.floor(Math.random() * availableImages.length);
  return availableImages[randomIndex];
}

// Read the JSON file
const filePath = path.join(__dirname, 'src', 'assets', 'data', 'aircraft_dummy_50.json');
const aircraftData = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// Update each aircraft with random image
aircraftData.forEach((aircraft, index) => {
  const randomImage = getRandomImage();
  aircraft.photo_aircraft = randomImage;
  console.log(`Aircraft ${index + 1} (${aircraft.tail_number}): ${randomImage}`);
});

// Write back to file
fs.writeFileSync(filePath, JSON.stringify(aircraftData, null, 2), 'utf8');
console.log('\n✅ Successfully updated all 50 aircraft images!');
console.log(`📁 Updated file: ${filePath}`);
