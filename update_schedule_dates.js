import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read MAREP dummy data
const scheduleDataPath = path.join(__dirname, 'src', 'assets', 'data', 'maintenance_schedule_dummy_50.json');
const scheduleData = JSON.parse(fs.readFileSync(scheduleDataPath, 'utf8'));

// Update dates to current month and future months (December 2025 onwards)
const updatedScheduleData = scheduleData.map((schedule, index) => {
  // Distribute schedules across December 2025 to February 2026
  const months = [
    { year: 2025, month: 11 }, // December 2025 (month 11 = Dec)
    { year: 2025, month: 11 }, // December 2025
    { year: 2026, month: 0 },  // January 2026
    { year: 2026, month: 0 },  // January 2026
    { year: 2026, month: 1 }   // February 2026
  ];
  
  const cycleMonths = months.length;
  const monthIndex = index % cycleMonths;
  const { year, month } = months[monthIndex];
  
  // Distribute days across the month (1-25)
  const day = ((index * 5) % 25) + 1;
  
  // Create start date
  const startDate = new Date(year, month, day, 8, 0, 0);
  // Create end date (5-10 days later)
  const duration = ((index % 10) + 5);
  const endDate = new Date(year, month, day + duration, 16, 0, 0);
  
  return {
    ...schedule,
    start_date: startDate.toISOString().replace('T', ' ').substring(0, 19),
    end_date: endDate.toISOString().replace('T', ' ').substring(0, 19)
  };
});

// Write updated data back to file
fs.writeFileSync(scheduleDataPath, JSON.stringify(updatedScheduleData, null, 2), 'utf8');

console.log('✅ Successfully updated maintenance schedule dates');
console.log(`📊 Total schedules updated: ${updatedScheduleData.length}`);

// Display sample of updated data
console.log('\n📋 Sample of updated schedule data:');
updatedScheduleData.slice(0, 10).forEach((schedule, index) => {
  console.log(`${index + 1}. ${schedule.name} - ${schedule.start_date} to ${schedule.end_date}`);
});
