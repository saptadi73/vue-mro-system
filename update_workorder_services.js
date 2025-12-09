import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read work order data
const workOrderPath = path.join(__dirname, 'src', 'assets', 'data', 'workorder_dummy_50.json');
const mroServicesPath = path.join(__dirname, 'src', 'assets', 'data', 'mro_services_dummy.json');

const workOrders = JSON.parse(fs.readFileSync(workOrderPath, 'utf8'));
const mroServices = JSON.parse(fs.readFileSync(mroServicesPath, 'utf8'));

console.log('Updating Work Orders with MRO Service information...');
console.log(`Total Work Orders: ${workOrders.length}`);
console.log(`Total MRO Services: ${mroServices.length}`);

// Map WO types to service types
const woTypeToServiceType = {
  'engine_task': ['overhaul', 'inspection'],
  'repair': ['repair'],
  'scheduled_maintenance': ['scheduled_check', 'inspection'],
  'inspection': ['inspection', 'scheduled_check'],
  'modification': ['modification', 'upgrade']
};

// Update each work order
let updated = 0;
workOrders.forEach(wo => {
  // Find matching services based on wo_type
  const serviceTypes = woTypeToServiceType[wo.wo_type] || ['repair'];
  const matchingServices = mroServices.filter(s => 
    serviceTypes.includes(s.service_type) || 
    s.category.toLowerCase().includes(wo.wo_type.replace('_', ' '))
  );
  
  if (matchingServices.length > 0) {
    // Pick a random matching service
    const randomService = matchingServices[Math.floor(Math.random() * matchingServices.length)];
    
    // Add service information to work order
    wo.service_id = randomService.id;
    wo.service_code = randomService.service_code;
    wo.service_name = randomService.service_name;
    wo.service_category = randomService.category;
    
    // Update cost estimates based on service
    wo.cost_estimate = randomService.base_price_usd;
    wo.estimated_hours = randomService.labor_hours;
    
    // If work order is completed, set actual costs
    if (wo.status === 'completed' && wo.cost_actual === null) {
      // Actual cost is usually 90-110% of estimate
      const variance = 0.9 + Math.random() * 0.2;
      wo.cost_actual = Math.round(randomService.base_price_usd * variance);
      wo.labor_hours = Math.round(randomService.labor_hours * variance * 10) / 10;
    }
    
    // Update ATA chapter from service
    wo.ata_chapter = randomService.ata_chapter;
    
    updated++;
  }
});

// Write updated data
fs.writeFileSync(workOrderPath, JSON.stringify(workOrders, null, 2));

console.log(`\n✅ Update completed!`);
console.log(`Work Orders Updated: ${updated}/${workOrders.length}`);

// Show statistics
const serviceUsage = {};
workOrders.forEach(wo => {
  if (wo.service_category) {
    serviceUsage[wo.service_category] = (serviceUsage[wo.service_category] || 0) + 1;
  }
});

console.log('\n📊 Service Category Distribution:');
Object.entries(serviceUsage)
  .sort((a, b) => b[1] - a[1])
  .forEach(([category, count]) => {
    console.log(`  ${category}: ${count} work orders`);
  });

// Calculate total costs
const totalEstimate = workOrders.reduce((sum, wo) => sum + (wo.cost_estimate || 0), 0);
const totalActual = workOrders.reduce((sum, wo) => sum + (wo.cost_actual || 0), 0);
const completedCount = workOrders.filter(wo => wo.status === 'completed').length;

console.log('\n💰 Cost Summary:');
console.log(`  Total Estimated Cost: $${totalEstimate.toLocaleString('en-US', {maximumFractionDigits: 0})}`);
console.log(`  Total Actual Cost (${completedCount} completed): $${totalActual.toLocaleString('en-US', {maximumFractionDigits: 0})}`);
console.log(`  Average WO Cost: $${Math.round(totalEstimate / workOrders.length).toLocaleString('en-US')}`);
