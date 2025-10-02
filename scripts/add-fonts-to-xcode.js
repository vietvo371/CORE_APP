#!/usr/bin/env node

/**
 * Script to automatically add font files to Xcode project
 * This modifies the project.pbxproj file to include font files
 */

const fs = require('fs');
const path = require('path');

const projectPath = path.join(__dirname, '..');
const iosProjectPath = path.join(projectPath, 'ios');
const projectPbxprojPath = path.join(iosProjectPath, 'Core_RN.xcodeproj', 'project.pbxproj');
const fontsPath = path.join(iosProjectPath, 'Core_RN', 'Resources', 'Fonts');

console.log('🔧 Adding font files to Xcode project...');

// Read the project.pbxproj file
let projectContent = fs.readFileSync(projectPbxprojPath, 'utf8');

// Get list of font files
const fontFiles = fs.readdirSync(fontsPath).filter(file => file.endsWith('.ttf'));

console.log(`📁 Found ${fontFiles.length} font files`);

// Generate unique IDs for font files (simplified approach)
const fontFileRefs = {};
const fontBuildFiles = {};

fontFiles.forEach((fontFile, index) => {
  const uuid1 = `FONT_${index}_REF_${Date.now()}`;
  const uuid2 = `FONT_${index}_BUILD_${Date.now()}`;
  
  fontFileRefs[fontFile] = uuid1;
  fontBuildFiles[fontFile] = uuid2;
});

// Add font file references
let fontRefsSection = '';
let fontBuildSection = '';

fontFiles.forEach(fontFile => {
  const fileRefId = fontFileRefs[fontFile];
  const buildFileId = fontBuildFiles[fontFile];
  
  fontRefsSection += `		${fileRefId} = {isa = PBXFileReference; lastKnownFileType = file; name = "${fontFile}"; path = "Resources/Fonts/${fontFile}"; sourceTree = "<group>"; };\n`;
  fontBuildSection += `		${buildFileId} = {isa = PBXBuildFile; fileRef = ${fileRefId}; };\n`;
});

// Add to PBXFileReference section
const fileRefRegex = /(.*PBXFileReference.*\n)(.*?)(.*End PBXFileReference.*)/s;
const fileRefMatch = projectContent.match(fileRefRegex);

if (fileRefMatch) {
  projectContent = projectContent.replace(fileRefRegex, `$1$2${fontRefsSection}$3`);
}

// Add to PBXBuildFile section
const buildFileRegex = /(.*PBXBuildFile.*\n)(.*?)(.*End PBXBuildFile.*)/s;
const buildFileMatch = projectContent.match(buildFileRegex);

if (buildFileMatch) {
  projectContent = projectContent.replace(buildFileRegex, `$1$2${fontBuildSection}$3`);
}

// Add fonts to the main group
const fontsGroupId = `FONTS_GROUP_${Date.now()}`;
const fontsGroupSection = `		${fontsGroupId} = {
			isa = PBXGroup;
			children = (
${fontFiles.map(fontFile => `				${fontFileRefs[fontFile]},`).join('\n')}
			);
			name = Fonts;
			path = "Resources/Fonts";
			sourceTree = "<group>";
		};`;

// Add fonts group to main group
const mainGroupRegex = /(.*Core_RN.*\n.*isa = PBXGroup;\n.*children = \(\n)(.*?)(.*\);)/s;
const mainGroupMatch = projectContent.match(mainGroupRegex);

if (mainGroupMatch) {
  projectContent = projectContent.replace(mainGroupRegex, `$1$2				${fontsGroupId},\n$3`);
}

// Add fonts group definition
const groupRegex = /(.*End PBXGroup.*\n)(.*?)(.*Begin PBXBuildFile)/s;
projectContent = projectContent.replace(groupRegex, `$1${fontsGroupSection}\n$2$3`);

// Add fonts to build phases
const resourcesBuildPhaseRegex = /(.*Resources.*buildActionMask.*files = \(\n)(.*?)(.*\);)/s;
const resourcesMatch = projectContent.match(resourcesBuildPhaseRegex);

if (resourcesMatch) {
  const fontBuildEntries = fontFiles.map(fontFile => `				${fontBuildFiles[fontFile]} /* ${fontFile} in Resources */,`).join('\n');
  projectContent = projectContent.replace(resourcesBuildPhaseRegex, `$1$2${fontBuildEntries}\n$3`);
}

// Write the modified project file
fs.writeFileSync(projectPbxprojPath, projectContent);

console.log('✅ Font files added to Xcode project');
console.log('📝 Next steps:');
console.log('1. Clean and rebuild the project');
console.log('2. Run: cd ios && xcodebuild clean && cd ..');
console.log('3. Run: yarn ios');
