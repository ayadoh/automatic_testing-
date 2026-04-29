const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    allowCypressEnv: false,
    experimentalRunAllSpecs: true,
    supportFile: false,
    setupNodeEvents(on, config) {
      const fs = require('fs');
      
      // Clear out the old file whenever Cypress starts fresh
      if (fs.existsSync('cypress/results.json')) {
        fs.unlinkSync('cypress/results.json');
      }

      on('task', {
        logAction({ action, inputs, result, status }) {
          const filePath = 'cypress/results.json';
          let logs = [];
          
          if (fs.existsSync(filePath)) {
            const rawData = fs.readFileSync(filePath);
            logs = JSON.parse(rawData);
          }
          
          logs.push({ action, inputs, result, status });
          fs.writeFileSync(filePath, JSON.stringify(logs, null, 2));
          
          return null;
        }
      });
    },
  },
});
