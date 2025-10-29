const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const sizes = [16, 32, 48, 64, 128, 256];
const inputPng = path.join(__dirname, '../resources/logo.png');
const outputIco = path.join(__dirname, '../build/icon.ico');

async function generateIcon() {
  try {
    // Read the input PNG
    const image = sharp(inputPng);
    
    // Generate all sizes
    const buffers = await Promise.all(
      sizes.map(size =>
        sharp(inputPng)
          .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toBuffer()
      )
    );

    // For Windows ICO, we'll use the largest size
    // Sharp doesn't support ICO format directly, so we'll use png2icons
    const png2icons = require('png2icons');
    
    const input = await sharp(inputPng)
      .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();

    const output = png2icons.createICO(input, png2icons.BICUBIC, 0, true);
    
    if (!fs.existsSync(path.dirname(outputIco))) {
      fs.mkdirSync(path.dirname(outputIco), { recursive: true });
    }
    
    fs.writeFileSync(outputIco, output);
    console.log('✓ Icon generated successfully:', outputIco);
  } catch (error) {
    console.error('Error generating icon:', error.message);
    process.exit(1);
  }
}

generateIcon();
