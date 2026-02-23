import { loadCatalog, saveCatalog } from '../store';
import { createCelestialObject } from '../celestial';

export function addObject(name: string, type: string): void {
  const catalog = loadCatalog();
  let nextId = 1;
  if (catalog.length > 0) {
    nextId = catalog[catalog.length - 1].id + 1;
  }
  const newObj = createCelestialObject(nextId, name, type);
  catalog.push(newObj);
  saveCatalog(catalog);
  console.log('Cataloged object ' + nextId);
}
