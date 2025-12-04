import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read existing maintenance data
const maintenanceFilePath = path.join(__dirname, 'src', 'assets', 'data', 'maintenance_program_dummy_50.json');
const maintenanceData = JSON.parse(fs.readFileSync(maintenanceFilePath, 'utf8'));

// Get existing aircraft IDs
const existingAircraftIds = [...new Set(maintenanceData.map(d => d.aircraft_id))];
console.log('Existing aircraft IDs:', existingAircraftIds.sort((a,b) => a-b));

// Missing aircraft IDs (1-50)
const missingIds = Array.from({length: 50}, (_, i) => i + 1).filter(id => !existingAircraftIds.includes(id));
console.log('Missing aircraft IDs:', missingIds);

// Get current max ID
const maxId = Math.max(...maintenanceData.map(d => d.id));
let currentId = maxId + 1;

// ATA Chapters
const ataChapters = ['21', '24', '25', '27', '28', '29', '32', '34', '36', '38', '45', '49', '51', '52', '53', '54', '55', '71', '72', '79'];

// Interval types
const intervalTypes = ['calendar', 'fh', 'fc'];

// Workorder types
const workorderTypes = ['line', 'a_check', 'c_check', 'd_check', 'cabin', 'structural', 'engine', 'repair'];

// Task name prefixes
const taskPrefixes = ['Inspection', 'Lubrication', 'Service', 'Check', 'Replacement', 'Overhaul', 'Test', 'Adjustment'];

// Function to generate random date
function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

// Function to generate maintenance tasks for an aircraft
function generateTasksForAircraft(aircraftId) {
  const numTasks = Math.floor(Math.random() * 5) + 3; // 3-7 tasks per aircraft
  const tasks = [];

  for (let i = 0; i < numTasks; i++) {
    const intervalType = intervalTypes[Math.floor(Math.random() * intervalTypes.length)];
    const intervalValue = Math.floor(Math.random() * 800) + 200; // 200-1000
    const ataChapter = ataChapters[Math.floor(Math.random() * ataChapters.length)];
    const active = Math.random() > 0.2; // 80% active
    const taskPrefix = taskPrefixes[Math.floor(Math.random() * taskPrefixes.length)];
    
    const lastPerformedDate = randomDate(new Date(2023, 0, 1), new Date(2024, 11, 1));
    const lastPerformedFH = Math.floor(Math.random() * 50000) + 30000;
    const lastPerformedFC = Math.floor(Math.random() * 30000) + 20000;

    let nextDueDate = null;
    let nextDueFH = null;
    let nextDueFC = null;

    if (intervalType === 'calendar') {
      nextDueDate = new Date(lastPerformedDate);
      nextDueDate.setDate(nextDueDate.getDate() + intervalValue);
      nextDueDate = nextDueDate.toISOString().split('T')[0] + ' 08:00:00';
    } else if (intervalType === 'fh') {
      nextDueFH = lastPerformedFH + intervalValue;
    } else if (intervalType === 'fc') {
      nextDueFC = lastPerformedFC + intervalValue;
    }

    const task = {
      id: currentId++,
      name: `${taskPrefix} Task ${currentId}`,
      code: `MTP-${String(currentId).padStart(3, '0')}`,
      aircraft_id: aircraftId,
      task_description: `Auto-generated ${taskPrefix.toLowerCase()} maintenance task description ${currentId}`,
      ata_chapter: ataChapter,
      interval_type: intervalType,
      interval_value: intervalValue,
      last_performed_date: lastPerformedDate.toISOString().split('T')[0] + ' 08:00:00',
      last_performed_fh: lastPerformedFH,
      last_performed_fc: lastPerformedFC,
      next_due_date: nextDueDate,
      next_due_fh: nextDueFH,
      next_due_fc: nextDueFC,
      active: active,
      responsible_id: Math.floor(Math.random() * 20) + 1,
      auto_create_wo: Math.random() > 0.5,
      workorder_type: workorderTypes[Math.floor(Math.random() * workorderTypes.length)],
      component_ids: Array.from({length: Math.floor(Math.random() * 4) + 1}, () => Math.floor(Math.random() * 120) + 1)
    };

    tasks.push(task);
  }

  return tasks;
}

// Generate tasks for missing aircraft
let newTasksCount = 0;
missingIds.forEach(aircraftId => {
  const tasks = generateTasksForAircraft(aircraftId);
  maintenanceData.push(...tasks);
  newTasksCount += tasks.length;
  console.log(`Aircraft ${aircraftId}: Generated ${tasks.length} tasks`);
});

// Sort by ID
maintenanceData.sort((a, b) => a.id - b.id);

// Write back to file
fs.writeFileSync(maintenanceFilePath, JSON.stringify(maintenanceData, null, 2), 'utf8');

console.log('\n✅ Successfully generated maintenance tasks!');
console.log(`📊 Added ${newTasksCount} new tasks for ${missingIds.length} aircraft`);
console.log(`📁 Total tasks now: ${maintenanceData.length}`);
console.log(`📁 Updated file: ${maintenanceFilePath}`);
