const request = require('supertest');
const fs = require('fs');
const path = require('path');

// Import the Express app directly for Supertest.
// This allows Jest to spin up testing instances automatically, eliminating ECONNREFUSED errors.
const app = require('../index'); 
const results = [];

const modulesDir = path.join(__dirname, 'modules');
const configFiles = fs.readdirSync(modulesDir).filter(file => file.endsWith('.testConfig.js'));

const mongoose = require('mongoose');

describe('Automated API Testing System', () => {
  // After all tests run, we format and write the results
  afterAll(async () => {
    console.table(results, ['action', 'inputs', 'dataTypes', 'output', 'status']);
    
    const resultsPath = path.join(__dirname, 'testResults.json');
    fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));
    console.log(`\nTest results exported successfully to ${resultsPath}`);
    
    // Close mongoose to gracefully exit jest
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  });

  for (const file of configFiles) {
    const configs = require(path.join(modulesDir, file));
    const moduleName = file.split('.')[0];
    
    describe(`Module: ${moduleName}`, () => {
      for (const config of configs) {
        it(`[${config.method.toUpperCase()}] ${config.url} - ${config.name}`, async () => {
          const method = config.method.toLowerCase();
          
          let req = request(app)[method](config.url);
          
          if (['post', 'put', 'patch'].includes(method) && config.input) {
            req = req.send(config.input);
          }

          const res = await req;
          
          // Determine inputs and types
          const inputs = config.input ? Object.keys(config.input).join(', ') : '';
          const dataTypes = config.input ? Object.values(config.input).map(v => typeof v).join(', ') : '';
          
          // Determine output type
          const outputType = res.body ? (Array.isArray(res.body) ? 'array' : typeof res.body) : 'undefined';
          
          // Log results according to requirements
          results.push({
            action: config.name,
            inputs: inputs || 'none',
            dataTypes: dataTypes || 'none',
            output: outputType,
            status: res.statusCode
          });
          
          // Basic expect statement to fulfill Jest requirement of having a test body
          // We just check that no unexpected server crashes happen (500)
          expect(res.statusCode).toBeLessThan(500);
        });
      }
    });
  }
});
