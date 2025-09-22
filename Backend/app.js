// app.js
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Recreate __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Build the absolute path to config.json
const configPath = path.join(__dirname, "dummy.json");

// ✅ Read the file contents
const rawData = fs.readFileSync(configPath, "utf-8");
console.log("[DATA]",rawData);

// ✅ Parse JSON into JS object
const config = JSON.parse(rawData);

// ✅ Use it
console.log("App Name:", config.appName);
console.log("Features:", config.features.join(", "));
