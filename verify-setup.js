#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Real-Time AI Search Chatbot setup...\n');

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

console.log(`📋 System Check:`);
console.log(`   Node.js: ${nodeVersion} ${majorVersion >= 16 ? '✅' : '❌ (v16+ required)'}`);

// Check if directories exist
const directories = [
  'backend',
  'frontend',
  'backend/routes',
  'backend/controllers',
  'backend/services',
  'backend/utils',
  'frontend/src',
  'frontend/src/components',
  'frontend/src/pages',
  'frontend/src/hooks',
  'frontend/src/styles'
];

console.log(`\n📁 Directory Structure:`);
directories.forEach(dir => {
  const exists = fs.existsSync(dir);
  console.log(`   ${dir}: ${exists ? '✅' : '❌'}`);
});

// Check critical files
const criticalFiles = [
  'backend/package.json',
  'backend/server.js',
  'backend/.env.example',
  'frontend/package.json',
  'frontend/vite.config.js',
  'frontend/src/main.jsx',
  'frontend/src/App.jsx',
  'README.md'
];

console.log(`\n📄 Critical Files:`);
criticalFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`   ${file}: ${exists ? '✅' : '❌'}`);
});

// Check if .env exists
const envExists = fs.existsSync('backend/.env');
console.log(`\n🔐 Environment Configuration:`);
console.log(`   backend/.env: ${envExists ? '✅' : '⚠️  (copy from .env.example)'}`);

if (envExists) {
  try {
    const envContent = fs.readFileSync('backend/.env', 'utf8');
    const hasLlamaKey = envContent.includes('LLAMA_API_KEY=') && !envContent.includes('LLAMA_API_KEY=your_');
    const hasSearchKey = envContent.includes('SEARCH_API_KEY=') && !envContent.includes('SEARCH_API_KEY=your_');
    
    console.log(`   LLAMA_API_KEY configured: ${hasLlamaKey ? '✅' : '⚠️'}`);
    console.log(`   SEARCH_API_KEY configured: ${hasSearchKey ? '✅' : '⚠️'}`);
  } catch (error) {
    console.log(`   Error reading .env: ❌`);
  }
}

// Check package.json dependencies
console.log(`\n📦 Dependencies:`);

try {
  const backendPkg = JSON.parse(fs.readFileSync('backend/package.json', 'utf8'));
  const backendDeps = Object.keys(backendPkg.dependencies || {}).length;
  console.log(`   Backend dependencies: ${backendDeps} packages ${backendDeps >= 5 ? '✅' : '❌'}`);
} catch (error) {
  console.log(`   Backend package.json: ❌`);
}

try {
  const frontendPkg = JSON.parse(fs.readFileSync('frontend/package.json', 'utf8'));
  const frontendDeps = Object.keys(frontendPkg.dependencies || {}).length;
  console.log(`   Frontend dependencies: ${frontendDeps} packages ${frontendDeps >= 8 ? '✅' : '❌'}`);
} catch (error) {
  console.log(`   Frontend package.json: ❌`);
}

// Check if node_modules exist
const backendModules = fs.existsSync('backend/node_modules');
const frontendModules = fs.existsSync('frontend/node_modules');

console.log(`\n🔧 Installation Status:`);
console.log(`   Backend installed: ${backendModules ? '✅' : '❌ (run: cd backend && npm install)'}`);
console.log(`   Frontend installed: ${frontendModules ? '✅' : '❌ (run: cd frontend && npm install)'}`);

// Summary
console.log(`\n📊 Setup Summary:`);
const allDirectories = directories.every(dir => fs.existsSync(dir));
const allFiles = criticalFiles.every(file => fs.existsSync(file));
const bothInstalled = backendModules && frontendModules;

if (allDirectories && allFiles && bothInstalled) {
  console.log(`   Status: ✅ Ready to run!`);
  console.log(`\n🚀 Next steps:`);
  console.log(`   1. Configure API keys in backend/.env`);
  console.log(`   2. Start backend: cd backend && npm run dev`);
  console.log(`   3. Start frontend: cd frontend && npm run dev`);
  console.log(`   4. Open http://localhost:5173`);
} else {
  console.log(`   Status: ⚠️  Setup incomplete`);
  console.log(`\n🔧 Required actions:`);
  if (!allDirectories || !allFiles) {
    console.log(`   - Re-run project generation`);
  }
  if (!backendModules) {
    console.log(`   - Install backend: cd backend && npm install`);
  }
  if (!frontendModules) {
    console.log(`   - Install frontend: cd frontend && npm install`);
  }
  if (!envExists) {
    console.log(`   - Copy backend/.env.example to backend/.env`);
    console.log(`   - Add your API keys to backend/.env`);
  }
}

console.log(`\n💡 For help, see README.md or PROJECT_STRUCTURE.md`);