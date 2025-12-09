const fs = require('fs');
const path = require('path');

// Read the vendor data
const vendorFilePath = path.join(__dirname, 'src', 'assets', 'data', 'vendor_dummy_50.json');
const vendors = JSON.parse(fs.readFileSync(vendorFilePath, 'utf8'));

// Realistic vendor names by type and country
const realisticVendorNames = [
  "AeroTech Solutions International",
  "Global Aviation Services Group",
  "Precision Aircraft Maintenance",
  "Skyward MRO Systems",
  "Phoenix Aviation Technologies",
  "Summit Aerospace Components",
  "Horizon Aircraft Services",
  "Delta Technical Services",
  "Atlas Aviation Solutions",
  "Quantum Aerospace Industries",
  "Meridian MRO Partners",
  "Vanguard Aviation Systems",
  "Pinnacle Aircraft Support",
  "Nexus Aerospace Technologies",
  "Sterling Aviation Services",
  "Apex MRO Solutions",
  "Titan Aircraft Components",
  "Everest Aviation Group",
  "Omega Technical Services",
  "Pacific Aerospace Industries",
  "Continental MRO Systems",
  "Nordic Aviation Solutions",
  "Alpine Aircraft Services",
  "Mediterranean Aerospace Group",
  "Arctic Aviation Technologies",
  "Tropical Aircraft Systems",
  "Equator MRO Services",
  "Polar Aviation Solutions",
  "Sahara Aerospace Industries",
  "Tundra Aircraft Support",
  "Rainforest Aviation Group",
  "Desert Aerospace Solutions",
  "Mountain Aircraft Services",
  "Valley MRO Technologies",
  "Coastal Aviation Systems",
  "Inland Aerospace Partners",
  "Island Aircraft Solutions",
  "Peninsula Aviation Group",
  "Bay Area MRO Services",
  "Harbor Aerospace Industries",
  "Lakeside Aircraft Support",
  "Riverside Aviation Technologies",
  "Hillside MRO Solutions",
  "Plateau Aerospace Group",
  "Canyon Aircraft Services",
  "Ridge Aviation Systems",
  "Summit Technical Partners",
  "Peak Aerospace Industries",
  "Crest Aviation Solutions",
  "Crown MRO Services"
];

// Realistic addresses by country
const addressTemplates = {
  "Qatar": [
    "Building 42, Doha Aviation District, Hamad International Airport Zone",
    "Tower 3, Lusail Marina, West Bay",
    "Unit 15, Industrial Area Street 38, Doha",
    "Floor 8, Business Park Tower, Al Sadd District",
    "Hangar 12, Doha International Airport Cargo Village"
  ],
  "UAE": [
    "Office 2301, Burj Plaza Tower 1, Sheikh Mohammed Bin Rashid Blvd, Dubai",
    "Building A3, Dubai Aviation City, Al Maktoum International Airport",
    "Unit 45, Sharjah International Airport Free Zone",
    "Floor 12, Marina Plaza, Abu Dhabi Corniche",
    "Warehouse 7, Dubai Cargo Village, Terminal 2"
  ],
  "Germany": [
    "Lufthansa Technik Campus, Weg beim Jäger 193, Hamburg",
    "Airbus Allee 1, Finkenwerder, Hamburg",
    "Frankfurt Airport Center, Building 451, Frankfurt am Main",
    "MTU Aero Engines Platz, Munich",
    "Cologne Bonn Airport Business Park, Hangar 5, Cologne"
  ],
  "United Kingdom": [
    "Heathrow Airport, Building 545, Terminal 5 Complex, London",
    "Gatwick Aviation Park, North Terminal, West Sussex",
    "Manchester Airport Industrial Estate, Building M90, Manchester",
    "Rolls-Royce Aerospace Park, Derby",
    "Birmingham Airport Enterprise Zone, Solihull"
  ],
  "United States": [
    "3800 N Lakewood Blvd, Long Beach, CA 90808",
    "7701 World Way West, Los Angeles International Airport, CA 90045",
    "Miami International Airport, Building 640, Miami, FL 33126",
    "5600 General Washington Drive, Alexandria, VA 22312",
    "2777 Summer Street, Stamford, CT 06905",
    "1351 W Mockingbird Lane, Dallas, TX 75247",
    "5430 LBJ Freeway, Suite 1200, Dallas, TX 75240",
    "SeaTac International Airport, Building 25-20, Seattle, WA 98188",
    "O'Hare International Airport, Cargo City, Chicago, IL 60666",
    "Phoenix Sky Harbor Airport, 3400 E Sky Harbor Blvd, Phoenix, AZ 85034"
  ],
  "France": [
    "Aéroport Paris-Charles de Gaulle, Bâtiment 3750, Roissy-en-France",
    "Zone Cargo 6, Aéroport Toulouse-Blagnac, Toulouse",
    "Safran Aircraft Engines Campus, Moissy-Cramayel",
    "10 Avenue Didier Daurat, Blagnac",
    "Aéroport Marseille Provence, Zone Technique, Marignane"
  ],
  "Singapore": [
    "540 Airport Boulevard, Changi Airport Terminal 1, Singapore 819663",
    "65 Airline Road, Singapore Changi Airport Cargo Complex",
    "3 Changi South Street 2, Xilin Districentre Tower, Singapore 486548",
    "80 Airport Boulevard, Changi Airport Terminal 2",
    "10 Airline Road, SIAEC Building, Singapore 819829"
  ],
  "China": [
    "Beijing Capital International Airport, Shunyi District, Beijing",
    "Shanghai Pudong International Airport, Zone B, Pudong New Area",
    "Guangzhou Baiyun International Airport, Huadu District",
    "Chengdu Shuangliu International Airport, Shuangliu District",
    "Shenzhen Bao'an International Airport, Bao'an District"
  ],
  "Japan": [
    "Tokyo Narita International Airport, Terminal 2 Cargo Building, Narita",
    "2-6-5 Haneda Airport, Ota-ku, Tokyo",
    "Kansai International Airport, Izumisano, Osaka",
    "Chubu Centrair International Airport, Tokoname, Aichi",
    "1-1 Airport, Chitose-shi, Hokkaido"
  ],
  "South Korea": [
    "Incheon International Airport, Cargo Terminal 2, Incheon",
    "272 Gonghang-ro, Jung-gu, Incheon",
    "Gimpo International Airport, Gangseo-gu, Seoul",
    "Gimhae International Airport, Gangseo-gu, Busan",
    "Korea Aerospace Industries Complex, Sacheon"
  ],
  "Australia": [
    "Sydney Airport, Building 355, Mascot NSW 2020",
    "Melbourne Airport, Tullamarine VIC 3045",
    "Brisbane Airport, Eagle Farm QLD 4009",
    "Perth Airport, Terminal 1, Perth WA 6105",
    "Adelaide Airport, West Beach SA 5024"
  ],
  "Canada": [
    "Toronto Pearson International Airport, 6301 Silver Dart Drive, Mississauga, ON",
    "Vancouver International Airport, 3211 Grant McConachie Way, Richmond, BC",
    "Montreal-Pierre Elliott Trudeau Airport, 975 Romeo-Vachon Blvd, Dorval, QC",
    "Calgary International Airport, 2000 Airport Road NE, Calgary, AB",
    "Bombardier Aerospace, 400 Côte-Vertu Rd W, Montreal, QC"
  ],
  "Brazil": [
    "São Paulo/Guarulhos International Airport, Rodovia Hélio Smidt, Guarulhos",
    "Rio de Janeiro-Galeão International Airport, Avenida Vinte de Janeiro",
    "Embraer S.A., Av. Brigadeiro Faria Lima, São José dos Campos",
    "Brasília International Airport, Lago Sul, Brasília",
    "Confins International Airport, Belo Horizonte, Minas Gerais"
  ],
  "Turkey": [
    "Istanbul Airport, Terminal Building, Arnavutköy, Istanbul",
    "Turkish Airlines Technic, Yeşilköy, Istanbul",
    "TAI Turkish Aerospace Industries, Fethiye Mahallesi, Ankara",
    "Sabiha Gökçen International Airport, Pendik, Istanbul",
    "Antalya Airport Technical Center, Antalya"
  ],
  "Netherlands": [
    "Amsterdam Airport Schiphol, Evert van de Beekstraat 202, Schiphol",
    "KLM Engineering & Maintenance, Schiphol-Rijk",
    "Fokker Services, Amsterdam",
    "Rotterdam The Hague Airport, Business Park, Rotterdam",
    "Eindhoven Airport Industrial Zone, Eindhoven"
  ],
  "Switzerland": [
    "Zurich Airport, The Circle, 8058 Zurich-Flughafen",
    "SR Technics, Zurich Airport Center, Zurich",
    "Geneva Airport, Route de l'Aéroport 21, Geneva",
    "Basel-Mulhouse Airport, EuroAirport, Basel",
    "RUAG Aviation, Seetalstrasse 175, Emmen"
  ]
};

// Generate realistic email from company name
function generateEmail(vendorName) {
  const cleanName = vendorName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '')
    .split(' ')[0];
  
  const domains = [
    'aviation.com',
    'aerospace.com',
    'mro-services.com',
    'aircraftservices.com',
    'aero-tech.com',
    'avionics.com',
    'flightservices.com'
  ];
  
  const prefixes = ['info', 'contact', 'sales', 'support', 'services'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  
  return `${prefix}@${cleanName}.${domain}`;
}

// Update vendors with realistic data
vendors.forEach((vendor, index) => {
  // Update vendor name
  vendor.vendor_name = realisticVendorNames[index] || `${realisticVendorNames[0]} ${index}`;
  
  // Update address based on country
  const countryAddresses = addressTemplates[vendor.country];
  if (countryAddresses) {
    const addressIndex = index % countryAddresses.length;
    vendor.address = countryAddresses[addressIndex];
  } else {
    // Fallback for countries not in template
    vendor.address = `${100 + index} Aviation Boulevard, ${vendor.country} International Airport`;
  }
  
  // Update email
  vendor.email = generateEmail(vendor.vendor_name);
  
  // Update website to match vendor name
  const websiteName = vendor.vendor_name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '');
  vendor.website = `https://www.${websiteName}.com`;
  
  // Update contact person with more realistic names
  const firstNames = [
    'James', 'Michael', 'Robert', 'John', 'David', 'William', 'Richard', 'Joseph',
    'Thomas', 'Christopher', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald',
    'Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan',
    'Jessica', 'Sarah', 'Karen', 'Nancy', 'Lisa', 'Betty', 'Margaret', 'Sandra',
    'Ashley', 'Kimberly', 'Emily', 'Donna', 'Michelle', 'Carol', 'Amanda', 'Melissa'
  ];
  
  const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
    'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
    'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White',
    'Harris', 'Clark', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King'
  ];
  
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[(index * 3) % lastNames.length];
  vendor.contact_person = `${firstName} ${lastName}`;
});

// Write updated data back to file
fs.writeFileSync(vendorFilePath, JSON.stringify(vendors, null, 2), 'utf8');

console.log('✅ Vendor data updated successfully!');
console.log(`📝 Updated ${vendors.length} vendors with realistic names, addresses, and emails`);
console.log('\nSample vendors:');
vendors.slice(0, 5).forEach(v => {
  console.log(`\n${v.id}. ${v.vendor_name}`);
  console.log(`   📍 ${v.address}`);
  console.log(`   📧 ${v.email}`);
  console.log(`   👤 ${v.contact_person}`);
});
