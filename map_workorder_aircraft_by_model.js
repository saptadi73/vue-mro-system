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

// Group aircraft by model name
const aircraftByModel = {};
aircraftData.forEach(aircraft => {
  const model = aircraft.model_name;
  if (!aircraftByModel[model]) {
    aircraftByModel[model] = [];
  }
  aircraftByModel[model].push(aircraft);
});

console.log('📊 Aircraft Model Distribution:');
Object.entries(aircraftByModel).forEach(([model, aircrafts]) => {
  console.log(`  ${model}: ${aircrafts.length} aircraft`);
});

// Map aircraft_id in workorders based on model matching
let matchedCount = 0;
let unmatchedCount = 0;
const modelUsageMap = {};

const updatedWorkorders = workorderData.map((workorder, index) => {
  const currentAircraftId = workorder.aircraft_id;
  const currentAircraft = aircraftData.find(a => a.id === currentAircraftId);
  
  if (currentAircraft) {
    // Find aircraft with same model
    const modelName = currentAircraft.model_name;
    const availableAircraft = aircraftByModel[modelName];
    
    if (availableAircraft && availableAircraft.length > 0) {
      // Cycle through available aircraft with same model
      if (!modelUsageMap[modelName]) {
        modelUsageMap[modelName] = 0;
      }
      
      const aircraftIndex = modelUsageMap[modelName] % availableAircraft.length;
      const selectedAircraft = availableAircraft[aircraftIndex];
      modelUsageMap[modelName]++;
      
      matchedCount++;
      
      return {
        ...workorder,
        aircraft_id: selectedAircraft.id,
        short_description: `${workorder.wo_type.replace(/_/g, ' ').toUpperCase()} for aircraft ${selectedAircraft.tail_number} (${selectedAircraft.model_name})`,
        description: `Auto-generated work order for aircraft ${selectedAircraft.tail_number}. Type: ${workorder.wo_type}. Model: ${selectedAircraft.model_name}. Operator: ${selectedAircraft.operator_id}`
      };
    }
  }
  
  unmatchedCount++;
  return workorder;
});

// Write updated data back
fs.writeFileSync(workorderPath, JSON.stringify(updatedWorkorders, null, 2));

console.log('\n✅ Update Complete!');
console.log(`  ✓ Matched workorders: ${matchedCount}`);
console.log(`  ✗ Unmatched workorders: ${unmatchedCount}`);
console.log(`\n📋 Aircraft Model Usage Distribution:`);
Object.entries(modelUsageMap).forEach(([model, usage]) => {
  const totalAvailable = aircraftByModel[model].length;
  console.log(`  ${model}: ${usage} workorders distributed across ${totalAvailable} aircraft`);
});

console.log('\n📝 Sample Updated Workorders:');
updatedWorkorders.slice(0, 3).forEach((wo) => {
  const aircraft = aircraftData.find(a => a.id === wo.aircraft_id);
  console.log(`  WO ${wo.request_number}: ${aircraft.tail_number} (${aircraft.model_name})`);
});
