const fs = require('fs');
const JavaScriptObfuscator = require('javascript-obfuscator');

const bundlePath = './dist/bundles/android/index.android.bundle';

const inputCode = fs.readFileSync(bundlePath, 'utf8');

const obfuscationResult = JavaScriptObfuscator.obfuscate(inputCode, {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.4,
  debugProtection: false,            
  debugProtectionInterval: 0,
  disableConsoleOutput: true,
  identifierNamesGenerator: 'hexadecimal',
  log: false,
  renameGlobals: false,              
  rotateStringArray: true,
  selfDefending: true,               
  stringArray: true,
  stringArrayEncoding: ['base64'],  
  stringArrayThreshold: 0.8,
  transformObjectKeys: true,
  unicodeEscapeSequence: false
});

fs.writeFileSync(bundlePath, obfuscationResult.getObfuscatedCode(), 'utf8');

console.log('✅ Obfuscation completed');

