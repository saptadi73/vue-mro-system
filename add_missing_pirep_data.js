import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pirepFilePath = path.join(__dirname, 'src', 'assets', 'data', 'pirep_dummy_50.json');
const pirepData = JSON.parse(fs.readFileSync(pirepFilePath, 'utf8'));

const existingAircraftIds = [...new Set(pirepData.map(d => d.aircraft_id))];
const missingIds = Array.from({length: 50}, (_, i) => i + 1).filter(id => !existingAircraftIds.includes(id));

console.log('Missing aircraft IDs:', missingIds);

// Get current max ID
const maxId = Math.max(...pirepData.map(d => d.id));
let currentId = maxId + 1;

// Defects
const defects = [
  'Hydraulic system leak',
  'Engine vibration',
  'Flap malfunction',
  'Landing gear door stuck',
  'Weather radar intermittent',
  'Autopilot disconnect',
  'Unusual vibration',
  'Cabin pressure warning',
  'Navigation system error',
  'Communication system failure',
  'Fuel gauge inaccurate',
  'APU not starting',
  'Oil pressure low',
  'Anti-ice system failure',
  'Brake system warning'
];

const severityLevels = ['minor', 'major', 'critical'];
const locations = ['Engine #1', 'Engine #2', 'Left Wing', 'Right Wing', 'Nose Landing Gear', 'Main Landing Gear', 'Cockpit', 'Fuselage', 'Tail', 'APU'];
const weatherConditions = ['Clear', 'Overcast', 'Rain', 'Fog', 'Thunderstorm'];
const flightPhases = ['preflight', 'takeoff', 'climb', 'cruise', 'descent', 'landing', 'postflight'];
const pilotNames = ['Capt. John', 'Capt. Sarah', 'Capt. Mike', 'Capt. Andi', 'Capt. Rizky', 'Capt. Tan', 'Capt. Lisa'];
const ataChapters = ['ATA 21', 'ATA 24', 'ATA 27', 'ATA 28', 'ATA 29', 'ATA 32', 'ATA 49', 'ATA 52', 'ATA 53', 'ATA 71', 'ATA 79'];

// Random date generator
function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

// Generate PIREP reports for missing aircraft
let newReportsCount = 0;
missingIds.forEach(aircraftId => {
  const numReports = Math.floor(Math.random() * 4) + 2; // 2-5 reports per aircraft
  
  for (let i = 0; i < numReports; i++) {
    const reportDate = randomDate(new Date(2024, 11, 1), new Date(2025, 1, 1));
    const flightNumber = `FL${Math.floor(Math.random() * 900) + 100}`;
    
    const report = {
      id: currentId++,
      date: reportDate.toISOString().replace('T', ' ').split('.')[0],
      aircraft_id: aircraftId,
      flight_number: flightNumber,
      pilot_name: pilotNames[Math.floor(Math.random() * pilotNames.length)],
      pilot_photo: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}`,
      block_time: Math.floor(Math.random() * 100) + 80,
      flight_time: Math.floor(Math.random() * 100) + 80,
      cycles: 1,
      defect: defects[Math.floor(Math.random() * defects.length)],
      severity_level: severityLevels[Math.floor(Math.random() * severityLevels.length)],
      defect_location: locations[Math.floor(Math.random() * locations.length)],
      manual_reference: {
        manual_chapter: ataChapters[Math.floor(Math.random() * ataChapters.length)],
        manual_page: `p.${Math.floor(Math.random() * 500) + 100}`,
        manual_index: `IDX-${Math.floor(Math.random() * 3000) + 1000}`
      },
      image_evidence: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}`,
      weather_condition: weatherConditions[Math.floor(Math.random() * weatherConditions.length)],
      flight_phase: flightPhases[Math.floor(Math.random() * flightPhases.length)],
      remarks: 'Auto-generated PIREP entry',
      created_wo_id: null
    };
    
    pirepData.push(report);
    newReportsCount++;
  }
  
  console.log(`Aircraft ${aircraftId}: Generated ${numReports} PIREP reports`);
});

// Sort by ID
pirepData.sort((a, b) => a.id - b.id);

// Write back to file
fs.writeFileSync(pirepFilePath, JSON.stringify(pirepData, null, 2), 'utf8');

console.log('\n✅ Successfully generated PIREP reports!');
console.log(`📊 Added ${newReportsCount} new reports for ${missingIds.length} aircraft`);
console.log(`📁 Total reports now: ${pirepData.length}`);
console.log(`📁 Updated file: ${pirepFilePath}`);
