import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load data
const aircraftPath = path.join(__dirname, 'src/assets/data/aircraft_dummy_50.json');
const workorderPath = path.join(__dirname, 'src/assets/data/workorder_dummy_50.json');

const aircraftData = JSON.parse(fs.readFileSync(aircraftPath, 'utf-8'));
const workorderData = JSON.parse(fs.readFileSync(workorderPath, 'utf-8'));

// Create a map of aircraft by ID
const aircraftMap = {};
aircraftData.forEach(aircraft => {
  aircraftMap[aircraft.id] = {
    tail_number: aircraft.tail_number,
    model_name: aircraft.model_name,
    manufacturer_id: aircraft.manufacturer_id,
    operator_id: aircraft.operator_id
  };
});

// Update workorders with correct aircraft information
const updatedWorkorders = workorderData.map(workorder => {
  const aircraft = aircraftMap[workorder.aircraft_id];
  
  if (aircraft) {
    return {
      ...workorder,
      short_description: `${workorder.wo_type.replace(/_/g, ' ').toUpperCase()} for aircraft ${aircraft.tail_number} (${aircraft.model_name})`,
      description: `Auto-generated work order for aircraft ${aircraft.tail_number}. Type: ${workorder.wo_type}. Model: ${aircraft.model_name}. Operator: ${workorder.aircraft_id ? aircraft.operator_id : 'Unknown'}`
    };
  }
  
  return workorder;
});

// Write updated data back
fs.writeFileSync(workorderPath, JSON.stringify(updatedWorkorders, null, 2));

console.log(`✅ Updated ${updatedWorkorders.length} workorders with correct aircraft information`);
console.log('Sample updates:');
updatedWorkorders.slice(0, 3).forEach((wo, idx) => {
  console.log(`  WO ${wo.request_number}: ${wo.short_description}`);
});
