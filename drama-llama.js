#!/usr/bin/env node

// Env Variable Drama Llama - Because your config shouldn't be a soap opera

const fs = require('fs');
const path = require('path');

// The three amigos that never agree on anything
const ENV_FILES = [
  '.env.development',
  '.env.staging', 
  '.env.production'
];

// Our dramatic cast of characters
const environments = {};
let missingVariables = new Set();
let dramaDetected = false;

console.log('🎭 DRAMA LLAMA ENTERS STAGE LEFT 🎭\n');

// Read all environment files like a nosy neighbor
ENV_FILES.forEach(envFile => {
  if (fs.existsSync(envFile)) {
    const envName = envFile.split('.')[2]; // Extract 'development', 'staging', etc.
    environments[envName] = {};
    
    const content = fs.readFileSync(envFile, 'utf8');
    content.split('\n').forEach(line => {
      if (line.trim() && !line.startsWith('#')) {
        const [key, value] = line.split('=').map(s => s.trim());
        if (key) {
          environments[envName][key] = value || '';
          missingVariables.add(key); // Track all possible variables
        }
      }
    });
    
    console.log(`✅ ${envName.toUpperCase()} has ${Object.keys(environments[envName]).length} variables`);
  } else {
    console.log(`❌ ${envFile} - File not found (typical drama)`);
  }
});

console.log('\n🔍 SPOTLIGHT ON THE DRAMA:\n');

// Find which variables are missing from which environments
missingVariables.forEach(variable => {
  const presentIn = [];
  const missingFrom = [];
  
  Object.keys(environments).forEach(env => {
    if (environments[env][variable] !== undefined) {
      presentIn.push(env);
    } else {
      missingFrom.push(env);
    }
  });
  
  if (missingFrom.length > 0 && presentIn.length > 0) {
    dramaDetected = true;
    console.log(`🎬 ${variable} is:`);
    console.log(`   Present in: ${presentIn.join(', ')}`);
    console.log(`   Missing from: ${missingFrom.join(', ')}`);
    console.log('');
  }
});

// The dramatic conclusion
if (dramaDetected) {
  console.log('🚨 DRAMA DETECTED! Your environments are having commitment issues.');
  console.log('💡 Tip: Make sure all variables exist in all environments (even if empty)');
  process.exit(1);
} else {
  console.log('🎉 NO DRAMA! All environments agree on their variables.');
  console.log('(This is suspiciously harmonious for software development)');
  process.exit(0);
}
