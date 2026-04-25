// Run with: npx ts-node --project tsconfig.scripts.json scripts/generate-sample-data.ts
import * as fs from "fs";
import * as path from "path";

// Import the sample data (adjust path as needed)
const sampleData = require("../lib/sampleData").default;

const outputPath = path.join(__dirname, "../data/sample_facilities.json");
fs.writeFileSync(outputPath, JSON.stringify(sampleData, null, 2));
console.log(`Generated ${sampleData.length} facilities → ${outputPath}`);
