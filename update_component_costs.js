import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Baca component dummy data
const componentPath = path.join(__dirname, 'src', 'assets', 'data', 'component_dummy_200.json');
const components = JSON.parse(fs.readFileSync(componentPath, 'utf-8'));

console.log(`Processing ${components.length} components...`);

// Function untuk generate cost berdasarkan component type
function generateCostData(component) {
  const type = component.component_type.toLowerCase();
  let baseCost = 0;
  
  // Base cost berdasarkan type komponen
  switch(type) {
    case 'engine':
      baseCost = 8000000; // $8M untuk engine
      break;
    case 'landing_gear':
      baseCost = 500000; // $500K untuk landing gear
      break;
    case 'apu':
      baseCost = 1200000; // $1.2M untuk APU
      break;
    case 'avionics':
      baseCost = 250000; // $250K untuk avionics
      break;
    case 'hydraulic':
      baseCost = 80000; // $80K untuk hydraulic
      break;
    case 'flight_control':
      baseCost = 150000; // $150K untuk flight control
      break;
    case 'electrical':
      baseCost = 60000; // $60K untuk electrical
      break;
    case 'fuel_system':
      baseCost = 120000; // $120K untuk fuel system
      break;
    case 'pneumatic':
      baseCost = 70000; // $70K untuk pneumatic
      break;
    default:
      baseCost = 50000; // default $50K
  }
  
  // Variasi ±20% untuk realism
  const variation = () => 0.8 + Math.random() * 0.4;
  
  // Calculate costs dengan relasi realistis
  const purchasePrice = Math.round(baseCost * variation());
  const marketValue = Math.round(purchasePrice * (0.3 + Math.random() * 0.5)); // 30-80% dari purchase
  const overhaulCost = Math.round(purchasePrice * (0.4 + Math.random() * 0.3)); // 40-70% dari purchase
  const repairCostEstimate = Math.round(overhaulCost * (0.3 + Math.random() * 0.4)); // 30-70% dari overhaul
  const replacementCost = Math.round(purchasePrice * (1.1 + Math.random() * 0.3)); // 110-140% dari purchase (inflasi)
  const scrapValue = Math.round(purchasePrice * (0.02 + Math.random() * 0.08)); // 2-10% dari purchase
  
  return {
    purchase_price: purchasePrice,
    repair_cost_estimate: repairCostEstimate,
    overhaul_cost: overhaulCost,
    replacement_cost: replacementCost,
    market_value: marketValue,
    scrap_value: scrapValue
  };
}

// Update semua components
let updatedCount = 0;
components.forEach((component, index) => {
  const costData = generateCostData(component);
  
  // Tambahkan cost fields ke component
  Object.assign(component, costData);
  
  updatedCount++;
  if (updatedCount % 20 === 0) {
    console.log(`Updated ${updatedCount}/${components.length} components`);
  }
});

// Simpan kembali ke file
fs.writeFileSync(componentPath, JSON.stringify(components, null, 2));

console.log(`\n✅ Successfully updated ${updatedCount} components with cost data`);

// Tampilkan summary per component type
const summary = {};
components.forEach(comp => {
  const type = comp.component_type;
  if (!summary[type]) {
    summary[type] = {
      count: 0,
      avgPurchase: 0,
      avgMarket: 0,
      totalPurchase: 0,
      totalMarket: 0
    };
  }
  summary[type].count++;
  summary[type].totalPurchase += comp.purchase_price;
  summary[type].totalMarket += comp.market_value;
});

console.log('\n📊 Cost Summary by Component Type:');
console.log('==========================================');
Object.keys(summary).forEach(type => {
  const data = summary[type];
  data.avgPurchase = Math.round(data.totalPurchase / data.count);
  data.avgMarket = Math.round(data.totalMarket / data.count);
  console.log(`${type.toUpperCase()}:`);
  console.log(`  Count: ${data.count}`);
  console.log(`  Avg Purchase: $${data.avgPurchase.toLocaleString()}`);
  console.log(`  Avg Market Value: $${data.avgMarket.toLocaleString()}`);
  console.log(`  Total Value: $${data.totalMarket.toLocaleString()}`);
  console.log('');
});

// Total fleet value
const totalFleetValue = components.reduce((sum, c) => sum + c.market_value, 0);
const totalPurchaseValue = components.reduce((sum, c) => sum + c.purchase_price, 0);
console.log('==========================================');
console.log(`💰 Total Fleet Purchase Value: $${totalPurchaseValue.toLocaleString()}`);
console.log(`💵 Total Fleet Market Value: $${totalFleetValue.toLocaleString()}`);
console.log(`📉 Depreciation: $${(totalPurchaseValue - totalFleetValue).toLocaleString()}`);
