const fs = require('fs');

try {
  // Read the JSON file created by Cypress
  const rawData = fs.readFileSync('cypress/results.json', 'utf8');
  const results = JSON.parse(rawData);

  // Helper function to gracefully truncate long strings
  const truncate = (str, n) => {
    return (str.length > n) ? str.substr(0, n - 1) + '...' : str;
  };

  // Build the clean array for the console table
  const tableData = results.map(item => ({
    Action: truncate(item.action || 'Unknown', 40),
    Inputs: truncate(item.inputs || 'N/A', 30),
    Result: truncate(item.result || 'Ok', 40),
    Status: item.status || 'PASS'
  }));

  console.log("\n==========================================================================================");
  console.log("                           FRONTEND AUTOMATION TEST RESULTS                               ");
  console.log("==========================================================================================\n");
  
  if (tableData.length === 0) {
    console.log("No data found! Make sure Cypress ran correctly.");
  } else {
    // Print the table clearly
    console.table(tableData);
  }

} catch (err) {
  console.log("Waiting for test results. (No results.json found yet!)");
}
