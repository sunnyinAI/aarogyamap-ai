// Run with: npx ts-node --project tsconfig.scripts.json scripts/process-excel.ts <file.xlsx>
import * as fs from "fs";
import * as path from "path";

async function processExcel(filePath: string) {
  const xlsx = await import("xlsx");
  const buffer = fs.readFileSync(filePath);
  const wb = xlsx.read(buffer, { type: "buffer" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const records = xlsx.utils.sheet_to_json(ws);
  
  const outputPath = path.join(
    path.dirname(filePath),
    path.basename(filePath, path.extname(filePath)) + ".json"
  );
  
  fs.writeFileSync(outputPath, JSON.stringify(records, null, 2));
  console.log(`Converted ${records.length} records → ${outputPath}`);
}

const args = process.argv.slice(2);
if (args[0]) {
  processExcel(args[0]).catch(console.error);
} else {
  console.log("Usage: npx ts-node scripts/process-excel.ts <file.xlsx>");
}
