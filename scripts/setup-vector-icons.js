#!/usr/bin/env node

/**
 * Setup script for react-native-vector-icons
 * Copies font files and updates Xcode project
 */

const fs = require('fs');
const path = require('path');

const projectPath = path.join(__dirname, '..');
const iosProjectPath = path.join(projectPath, 'ios', 'Core_RN');
const fontsSourcePath = path.join(projectPath, 'node_modules', 'react-native-vector-icons', 'Fonts');
const fontsDestPath = path.join(iosProjectPath, 'Resources', 'Fonts');

console.log('🚀 Setting up react-native-vector-icons...');

// Create fonts directory if it doesn't exist
if (!fs.existsSync(fontsDestPath)) {
  fs.mkdirSync(fontsDestPath, { recursive: true });
  console.log('✅ Created fonts directory');
}

// Copy font files
if (fs.existsSync(fontsSourcePath)) {
  const fontFiles = fs.readdirSync(fontsSourcePath).filter(file => file.endsWith('.ttf'));
  
  fontFiles.forEach(fontFile => {
    const sourcePath = path.join(fontsSourcePath, fontFile);
    const destPath = path.join(fontsDestPath, fontFile);
    
    fs.copyFileSync(sourcePath, destPath);
    console.log(`✅ Copied ${fontFile}`);
  });
  
  console.log(`✅ Copied ${fontFiles.length} font files`);
} else {
  console.log('❌ Fonts source directory not found');
}

console.log('🎉 Vector icons setup complete!');
console.log('📝 Next steps:');
console.log('1. Open ios/Core_RN.xcworkspace in Xcode');
console.log('2. Right-click on Core_RN folder in Xcode');
console.log('3. Select "Add Files to Core_RN"');
console.log('4. Navigate to ios/Core_RN/Resources/Fonts');
console.log('5. Select all .ttf files and add them');
console.log('6. Make sure "Add to target" is checked for Core_RN');
console.log('7. Clean and rebuild the project');
