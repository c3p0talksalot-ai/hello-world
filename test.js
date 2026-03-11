const { hello } = require('./index.js');

let passed = 0;
let failed = 0;

// Test 1: Default greeting
const result1 = hello();
if (result1 === 'Hello, World!') {
  console.log('✓ Test 1 passed: Default greeting');
  passed++;
} else {
  console.log('✗ Test 1 failed: Expected "Hello, World!", got "' + result1 + '"');
  failed++;
}

// Test 2: Custom name
const result2 = hello('Robel');
if (result2 === 'Hello, Robel!') {
  console.log('✓ Test 2 passed: Custom name');
  passed++;
} else {
  console.log('✗ Test 2 failed: Expected "Hello, Robel!", got "' + result2 + '"');
  failed++;
}

// Test 3: Empty string
const result3 = hello('');
if (result3 === 'Hello, !') {
  console.log('✓ Test 3 passed: Empty string');
  passed++;
} else {
  console.log('✗ Test 3 failed: Expected "Hello, !", got "' + result3 + '"');
  failed++;
}

// Summary
console.log('\n--- Results ---');
console.log(`Passed: ${passed}/${passed + failed}`);
console.log(`Failed: ${failed}/${passed + failed}`);

process.exit(failed > 0 ? 1 : 0);