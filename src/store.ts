import * as fs from 'fs';
import * as path from 'path';
import { CelestialObject } from './celestial';

const STORAGE_FILE = path.join(process.cwd(), 'catalog.json');

export function loadCatalog(): CelestialObject[] {
  try {
    const data = fs.readFileSync(STORAGE_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

export function saveCatalog(objects: CelestialObject[]): void {
  const data = JSON.stringify(objects, null, 2);
  fs.writeFileSync(STORAGE_FILE, data);
}
