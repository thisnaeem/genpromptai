const png2icons = require('png2icons');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '../resources/logo.png');
const outputIcoPath = path.join(__dirname, '../build/icon.ico');
const outputPngPath = path.join(__dirname, '../build/icon.png');

console.log('Generating icons from logo.png...');

async function generateIcons() {
  try {
    // First, resize to 256x256 to ensure proper size
    const resized256 = await sharp(inputPath)
      .resize(256, 256, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png()
      .toBuffer();
    
    // Save as PNG for Linux
    fs.writeFileSync(outputPngPath, resized256);
    console.log('✓ Generated icon.png (256x256)');
    
    // Generate ICO with multiple sizes for Windows
    const output = png2icons.createICO(resized256, png2icons.BICUBIC, 0, true, true);
    fs.writeFileSync(outputIcoPath, output);
    console.log('✓ Generated icon.ico with multiple sizes');
    
    // Verify the ICO file
    const stats = fs.statSync(outputIcoPath);
    console.log(`  Size: ${(stats.size / 1024).toFixed(2)} KB`);
    console.log(`  Location: ${outputIcoPath}`);
    
    console.log('\n✓ All icons generated successfully!');
  } catch (error) {
    console.error('✗ Failed to generate icons:', error.message);
    console.error(error);
    process.exit(1);
  }
}

generateIcons();
