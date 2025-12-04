import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pirepFilePath = path.join(__dirname, 'src', 'assets', 'data', 'pirep_dummy_50.json');
const data = JSON.parse(fs.readFileSync(pirepFilePath, 'utf8'));

const existingAircraftIds = [...new Set(data.map(d => d.aircraft_id))];
console.log('Existing aircraft IDs with PIREP data:', existingAircraftIds.sort((a,b) => a-b));
console.log('Total unique aircraft with PIREPs:', existingAircraftIds.length);

const missingIds = Array.from({length: 50}, (_, i) => i + 1).filter(id => !existingAircraftIds.includes(id));
console.log('Missing aircraft IDs:', missingIds);
console.log('Total missing:', missingIds.length);

// Check aircraft ID 1
const aircraft1Pireps = data.filter(d => d.aircraft_id === 1);
console.log(`\nAircraft ID 1 has ${aircraft1Pireps.length} PIREP reports`);
