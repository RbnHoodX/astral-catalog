import { loadCatalog } from '../store';

export function listObjects(): void {
  const catalog = loadCatalog();

  if (catalog.length === 0) {
    console.log('No objects found');
    return;
  }

  console.log('Catalog:');
  for (let i = 0; i < catalog.length; i++) {
    const obj = catalog[i];
    console.log(obj.id + ': ' + obj.name + ' (' + obj.type + ')');
  }
}
