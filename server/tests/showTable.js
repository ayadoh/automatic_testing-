const results = require('./testResults.json');

// Helper to truncate long strings so they don't break the terminal table wrapping
const truncate = (str, max) => (str.length > max ? str.substring(0, max - 3) + '...' : str);

const formattedResults = results.map(row => ({
  action: truncate(row.action, 25),
  inputs: truncate(row.inputs, 25),
  dataTypes: truncate(row.dataTypes, 25),
  output: typeof row.output === 'string' ? truncate(row.output, 10) : row.output,
  status: row.status
}));

console.log('\n--- API TEST RESULTS ---');
console.table(formattedResults);
