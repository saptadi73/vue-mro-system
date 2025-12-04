import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const maintenanceFilePath = path.join(__dirname, 'src', 'assets', 'data', 'maintenance_program_dummy_50.json');
const data = JSON.parse(fs.readFileSync(maintenanceFilePath, 'utf8'));

const aircraft1Tasks = data.filter(d => d.aircraft_id === 1);

console.log(`Aircraft ID 1 has ${aircraft1Tasks.length} maintenance tasks:\n`);
aircraft1Tasks.forEach(t => {
  console.log(`- ${t.code}: ${t.name}`);
  console.log(`  Type: ${t.interval_type}, ATA: ${t.ata_chapter}, Status: ${t.active ? 'Active' : 'Inactive'}`);
  console.log(`  Last Performed: ${t.last_performed_date}`);
  console.log(`  Next Due: ${t.next_due_date || t.next_due_fh || t.next_due_fc || 'N/A'}`);
  console.log('');
});
