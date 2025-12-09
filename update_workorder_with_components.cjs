const fs = require('fs');
const path = require('path');

// Read data files
const workorderPath = path.join(__dirname, 'src/assets/data/workorder_dummy_50.json');
const componentPath = path.join(__dirname, 'src/assets/data/component_dummy_200.json');

const workorders = JSON.parse(fs.readFileSync(workorderPath, 'utf-8'));
const components = JSON.parse(fs.readFileSync(componentPath, 'utf-8'));

// Update each workorder with integrated parts and cost breakdown
const updatedWorkorders = workorders.map(wo => {
  // Create parts_list from required_parts - use actual component IDs
  const parts_list = [];
  
  if (wo.required_parts && Array.isArray(wo.required_parts)) {
    // Map invalid IDs to valid component IDs (1-200)
    const partIds = wo.required_parts.map(id => {
      // Convert any ID to a valid component ID between 1-200
      const validId = ((id - 1) % 200) + 1;
      return validId;
    });
    
    // Remove duplicates and process each part
    const uniqueIds = new Set(partIds);
    
    uniqueIds.forEach(componentId => {
      const component = components.find(c => c.id === componentId);
      if (component) {
        const quantity = Math.floor(Math.random() * 3) + 1; // 1-3 quantity
        
        parts_list.push({
          component_id: component.id,
          part_number: component.part_number,
          product_code: component.product_code,
          component_type: component.component_type,
          manufacturer: component.manufacturer,
          quantity: quantity,
          unit_price: component.replacement_cost,
          subtotal: component.replacement_cost * quantity
        });
      }
    });
  }
  
  // Calculate cost breakdown
  const labor_rate = 125; // Default labor rate per hour
  const labor_cost = wo.estimated_hours * labor_rate;
  
  const parts_cost = parts_list.reduce((sum, part) => sum + part.subtotal, 0);
  
  const overhead_percentage = 15; // 15% overhead
  const overhead_cost = (labor_cost + parts_cost) * (overhead_percentage / 100);
  
  const total_estimated_cost = labor_cost + parts_cost + overhead_cost;
  
  // Calculate actual cost if work is completed
  let actual_cost = null;
  if (wo.status === 'completed' && wo.labor_hours) {
    const actual_labor = wo.labor_hours * labor_rate;
    const actual_overhead = (actual_labor + parts_cost) * (overhead_percentage / 100);
    actual_cost = actual_labor + parts_cost + actual_overhead;
  }
  
  return {
    ...wo,
    parts_list: parts_list,
    cost_breakdown: {
      labor_rate: labor_rate,
      labor_hours: wo.estimated_hours,
      labor_cost: labor_cost,
      parts_cost: parts_cost,
      overhead_percentage: overhead_percentage,
      overhead_cost: overhead_cost,
      total_estimated: total_estimated_cost
    },
    cost_estimate: Math.round(total_estimated_cost),
    cost_actual: actual_cost ? Math.round(actual_cost) : null,
    // Keep required_parts for backward compatibility
    required_parts: wo.required_parts
  };
});

// Write updated workorders back
fs.writeFileSync(workorderPath, JSON.stringify(updatedWorkorders, null, 2), 'utf-8');
console.log(`✓ Updated ${updatedWorkorders.length} workorders with integrated component data and cost breakdown`);
