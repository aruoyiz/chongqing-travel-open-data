import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));

const places = readJson("data/places.json");
assert.equal(places.length, 12, `Expected 12 places, got ${places.length}`);

for (const p of places) {
  assert.ok(p.id && typeof p.id === "string", "Place missing id");
  assert.ok(p.nameZh && p.nameZh.trim().length > 0, `${p.id}: missing nameZh`);
  assert.ok(p.addressZh && p.addressZh.trim().length > 0, `${p.id}: missing addressZh`);
  assert.equal(typeof p.lat, "number", `${p.id}: lat must be number`);
  assert.equal(typeof p.lng, "number", `${p.id}: lng must be number`);
  assert.ok(p.lat >= 28.5 && p.lat <= 31.5, `${p.id}: lat ${p.lat} out of Chongqing bounds [28.5, 31.5]`);
  assert.ok(p.lng >= 105.0 && p.lng <= 109.5, `${p.id}: lng ${p.lng} out of Chongqing bounds [105.0, 109.5]`);
}

// Parse CSV rows respecting quoted newlines/commas
function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    if (inQuotes) {
      if (ch === '"' && csvText[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch !== "\r") {
      field += ch;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const csvText = fs.readFileSync(path.join(ROOT, "data/places.csv"), "utf8");
const csvRows = parseCsvRows(csvText.trim());
assert.equal(csvRows.length - 1, places.length, `CSV data rows (${csvRows.length - 1}) must match places.json (${places.length})`);

const visa = readJson("data/visa-free-2026.json");
assert.equal(visa.transit240hCountries.length, 57, `Expected 57 240h countries, got ${visa.transit240hCountries.length}`);
assert.equal(new Set(visa.transit240hCountries).size, 57, "Duplicate countries in transit240hCountries");
assert.equal(visa.unilateral30dCountries.length, 49, `Expected 49 30d countries, got ${visa.unilateral30dCountries.length}`);
assert.equal(new Set(visa.unilateral30dCountries).size, 49, "Duplicate countries in unilateral30dCountries");

const taxi = readJson("data/taxi-cards.json");
assert.ok(Array.isArray(taxi.cards) && taxi.cards.length === 12, `Expected 12 taxi cards, got ${taxi.cards?.length}`);
assert.ok(Array.isArray(taxi.driverPhrases) && taxi.driverPhrases.length > 0, "Expected non-empty driverPhrases");

console.log(
  `Validated chongqing-travel-open-data: ${places.length} places, ${csvRows.length - 1} CSV rows, ` +
    `${visa.transit240hCountries.length} 240h countries, ${visa.unilateral30dCountries.length} 30d countries, ` +
    `${taxi.cards.length} taxi cards.`
);
