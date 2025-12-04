# Technician Images for MAREP

## Directory Structure
Place technician photos in this directory: `src/assets/images/technician/`

## Required Images
The system expects 20 technician images named:
- tech_001.jpg
- tech_002.jpg
- tech_003.jpg
- tech_004.jpg
- tech_005.jpg
- tech_006.jpg
- tech_007.jpg
- tech_008.jpg
- tech_009.jpg
- tech_010.jpg
- tech_011.jpg
- tech_012.jpg
- tech_013.jpg
- tech_014.jpg
- tech_015.jpg
- tech_016.jpg
- tech_017.jpg
- tech_018.jpg
- tech_019.jpg
- tech_020.jpg

## Image Requirements
- **Format**: JPG, JPEG, or PNG
- **Recommended Size**: 400x400px (1:1 ratio for profile photos)
- **File Size**: Less than 500KB per image
- **Content**: Professional headshots of aircraft maintenance technicians

## How to Add Images

### Option 1: Use Placeholder Images
1. Download placeholder images from:
   - https://thispersondoesnotexist.com (AI-generated faces)
   - https://randomuser.me (random profile pictures)
   - https://unsplash.com/s/photos/engineer (professional photos)

2. Rename them to match the naming convention above

3. Place them in `src/assets/images/technician/`

### Option 2: Use Custom Images
1. Collect or create your own technician photos
2. Ensure they meet the requirements above
3. Rename to match the convention
4. Place in the directory

## Update Data
After adding images, run the update script:

```bash
node update_marep_technician_images.js
```

This will randomly assign technician images to all 50 MAREP reports in `marep_dummy_50.json`.

## Verification
Check that images are loading correctly by:
1. Running the development server
2. Navigate to any aircraft's MAREP page
3. Verify technician photos display in the table

## Notes
- The system will fallback to a default image if specific images are not found
- Images are loaded dynamically using Vite's `new URL()` import
- Same technician may appear with different images (randomized)
- For production, replace dummy images with real technician photos
