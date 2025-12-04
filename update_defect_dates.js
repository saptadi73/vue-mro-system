import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read MAREP data
const marepPath = path.join(__dirname, 'src', 'assets', 'data', 'marep_dummy_50.json');
const marepData = JSON.parse(fs.readFileSync(marepPath, 'utf8'));

// Read PIREP data
const pirepPath = path.join(__dirname, 'src', 'assets', 'data', 'pirep_dummy_50.json');
const pirepData = JSON.parse(fs.readFileSync(pirepPath, 'utf8'));

// Function to generate random date in last 6 months (Jul-Dec 2025)
function getRandomDateInLast6Months() {
  const now = new Date('2025-12-04'); // Current date
  const sixMonthsAgo = new Date('2025-07-01'); // Start of July 2025
  
  const timeRange = now.getTime() - sixMonthsAgo.getTime();
  const randomTime = sixMonthsAgo.getTime() + Math.random() * timeRange;
  const randomDate = new Date(randomTime);
  
  const year = randomDate.getFullYear();
  const month = String(randomDate.getMonth() + 1).padStart(2, '0');
  const day = String(randomDate.getDate()).padStart(2, '0');
  const hour = String(Math.floor(Math.random() * 24)).padStart(2, '0');
  const minute = String(Math.floor(Math.random() * 60)).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hour}:${minute}:00`;
}

// Update MAREP dates
console.log('Updating MAREP dates...');
marepData.forEach((marep, index) => {
  const newDate = getRandomDateInLast6Months();
  marep.date = newDate;
  
  // Update completion_time to be after date if status is closed
  if (marep.status === 'closed') {
    const dateObj = new Date(newDate);
    dateObj.setDate(dateObj.getDate() + Math.floor(Math.random() * 10) + 1); // 1-10 days later
    
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    const hour = String(Math.floor(Math.random() * 24)).padStart(2, '0');
    const minute = String(Math.floor(Math.random() * 60)).padStart(2, '0');
    
    marep.completion_time = `${year}-${month}-${day} ${hour}:${minute}:00`;
  }
  
  if ((index + 1) % 10 === 0) {
    console.log(`Updated ${index + 1}/${marepData.length} MAREP records`);
  }
});

// Update PIREP dates
console.log('Updating PIREP dates...');
pirepData.forEach((pirep, index) => {
  pirep.date = getRandomDateInLast6Months();
  
  if ((index + 1) % 20 === 0) {
    console.log(`Updated ${index + 1}/${pirepData.length} PIREP records`);
  }
});

// Write updated data back to files
fs.writeFileSync(marepPath, JSON.stringify(marepData, null, 2), 'utf8');
console.log(`✓ Updated ${marepData.length} MAREP records`);

fs.writeFileSync(pirepPath, JSON.stringify(pirepData, null, 2), 'utf8');
console.log(`✓ Updated ${pirepData.length} PIREP records`);

// Show distribution
const monthCounts = {
  '2025-07': { marep: 0, pirep: 0 },
  '2025-08': { marep: 0, pirep: 0 },
  '2025-09': { marep: 0, pirep: 0 },
  '2025-10': { marep: 0, pirep: 0 },
  '2025-11': { marep: 0, pirep: 0 },
  '2025-12': { marep: 0, pirep: 0 }
};

marepData.forEach(m => {
  const month = m.date.substring(0, 7);
  if (monthCounts[month]) monthCounts[month].marep++;
});

pirepData.forEach(p => {
  const month = p.date.substring(0, 7);
  if (monthCounts[month]) monthCounts[month].pirep++;
});

console.log('\nDistribution by month:');
Object.keys(monthCounts).forEach(month => {
  const total = monthCounts[month].marep + monthCounts[month].pirep;
  console.log(`${month}: MAREP=${monthCounts[month].marep}, PIREP=${monthCounts[month].pirep}, Total=${total}`);
});

console.log('\n✅ All dates updated successfully!');
