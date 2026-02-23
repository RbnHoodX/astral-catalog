import { loadCatalog, saveCatalog } from '../store';

export function deleteObject(id: number): void {
  const catalog = loadCatalog();
  const index = catalog.findIndex(obj => obj.id === id);

  if (index === -1) {
    console.log('Object not found');
    return;
  }

  catalog.splice(index, 1);
  saveCatalog(catalog);
  console.log('Object deleted');
}
